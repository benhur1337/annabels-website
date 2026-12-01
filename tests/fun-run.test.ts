import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { buildFunRunConfirmationEmail } from "../app/api/inquiries/emails";
import { readMultipart } from "../lib/multipart";
import { AGE_GROUPS, MAX_RUNNERS, TSHIRT_SIZES, readRunners, runnerFee } from "../lib/fun-run";
import { registrationsCsv, registrationsExcel } from "../lib/fun-run-export";
import { openRoster, receiptType, seal, unseal } from "../lib/fun-run-storage";

function roster() {
  const form = new FormData();
  for (const [i, ageGroup] of AGE_GROUPS.entries()) {
    form.append("runnerName", `บี ${i + 1}`);
    form.append("ageGroup", ageGroup);
    form.append("tshirtSize", TSHIRT_SIZES[i]);
  }
  return form;
}

test("a group requires one valid age group per runner and derives the entry category", () => {
  const form = roster();
  assert.deepEqual(AGE_GROUPS.map(runnerFee), [0, 500, 500, 500]);
  assert.deepEqual(readRunners(form)?.map(({ ageGroup, category }) => [ageGroup, category]), [
    ["under6", "child"], ["age6To12", "child"], ["age13To17", "child"], ["adult", "adult"],
  ]);

  const invalid = new FormData();
  invalid.set("runnerName", "Runner");
  invalid.set("tshirtSize", "M");
  for (const ageGroup of ["", "other"]) {
    invalid.set("ageGroup", ageGroup);
    assert.equal(readRunners(invalid), null);
  }
  invalid.delete("ageGroup");
  assert.equal(readRunners(invalid), null);
  invalid.set("ageGroup", "adult");
  for (const tshirtSize of ["", "XXXL"]) {
    invalid.set("tshirtSize", tshirtSize);
    assert.equal(readRunners(invalid), null);
  }
  invalid.delete("tshirtSize");
  assert.equal(readRunners(invalid), null);
  invalid.set("tshirtSize", "M");
  invalid.set("runnerName", " ");
  assert.equal(readRunners(invalid), null);

  form.set("category", "child");
  form.set("document", "passport");
  form.set("number", "A012345");
  assert.deepEqual(readRunners(form)?.at(-1), { name: "บี 4", ageGroup: "adult", tshirtSize: "K10", category: "adult" });

  const tooLarge = new FormData();
  for (let i = 0; i <= MAX_RUNNERS; i++) {
    tooLarge.append("runnerName", "Runner");
    tooLarge.append("ageGroup", "adult");
    tooLarge.append("tshirtSize", "M");
  }
  assert.equal(readRunners(tooLarge), null);
});

test("rosters round-trip privately and altered ciphertext is rejected", () => {
  const previous = process.env.FUN_RUN_DATA_KEY;
  process.env.FUN_RUN_DATA_KEY = randomBytes(32).toString("hex");
  try {
    const runners = readRunners(roster())!.map(runner => ({ ...runner, fee: runnerFee(runner.ageGroup) }));
    const encrypted = seal(Buffer.from(JSON.stringify(runners)));
    assert.equal(encrypted.includes(Buffer.from("บี 1")), false);
    assert.deepEqual(openRoster(encrypted), runners);
    const legacy = seal(Buffer.from(JSON.stringify([
      { name: "Legacy Runner", category: "child", document: "passport", number: "A012345" },
      { name: "Older Runner", category: "child", ageGroup: "age6To12" },
      { name: "Legacy Adult", category: "adult" },
    ])));
    assert.deepEqual(openRoster(legacy), [
      { name: "Legacy Runner", category: "child", ageGroup: undefined, tshirtSize: undefined, fee: 0 },
      { name: "Older Runner", category: "child", ageGroup: "age6To12", tshirtSize: undefined, fee: 0 },
      { name: "Legacy Adult", category: "adult", ageGroup: undefined, tshirtSize: undefined, fee: 500 },
    ]);
    encrypted[28] ^= 1;
    assert.throws(() => unseal(encrypted));
  } finally {
    if (previous === undefined) delete process.env.FUN_RUN_DATA_KEY;
    else process.env.FUN_RUN_DATA_KEY = previous;
  }
});

test("receipts are classified by file contents", () => {
  assert.equal(receiptType(Buffer.from("%PDF-1.7")), "pdf");
  assert.equal(receiptType(Buffer.from("89504e470d0a1a0a", "hex")), "png");
  assert.equal(receiptType(Buffer.from("ffd8ffe0", "hex")), "jpg");
  assert.equal(receiptType(Buffer.from("<html>")), null);
});

test("exports preserve Unicode and neutralize spreadsheet formulas", () => {
  const rows = [['=1+1', 'O"Brien, บี', '13–17', 'A&B']];
  assert.equal(registrationsCsv(rows), '\uFEFF"\'=1+1","O""Brien, บี","13–17","A&B"\r\n');
  assert.match(registrationsExcel(rows), /ss:Type="String">13–17</);
  assert.match(registrationsExcel(rows), /ss:Type="String">=1\+1</);
  assert.match(registrationsExcel(rows), /A&amp;B/);
});

test("the branded acknowledgement includes the registration reference and group size", () => {
  const { html, text } = buildFunRunConfirmationEmail("test-reference", 3, 500);
  assert.match(html, /Annabel's Early Years/);
  assert.match(html, /test-reference/);
  assert.match(text, /Number of runners: 3/);
  assert.match(text, /check your payment/);
  assert.match(text, /Saturday 16 January 2027, 7am to 10am/);
  assert.match(text, /฿500/);
  const free = buildFunRunConfirmationEmail("free", 2, 0).text;
  assert.match(free, /Runners under 6 enter free/);
  assert.doesNotMatch(free, /payment receipt/);
});


test("multipart posts accept the browser's original local host and reject other origins", async () => {
  const form = new FormData();
  form.set("name", "Runner");
  const post = (origin: string) => new Request("http://localhost:3000/api/fun-run", {
    method: "POST", body: form, headers: { origin, host: "127.0.0.1:3000" },
  });
  assert.ok(await readMultipart(post("http://127.0.0.1:3000"), 1024) instanceof FormData);
  const crossOrigin = await readMultipart(post("https://example.org"), 1024);
  assert.ok(crossOrigin instanceof Response && crossOrigin.status === 403);
});
