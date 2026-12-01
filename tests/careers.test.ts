import assert from "node:assert/strict";
import { beforeEach, afterEach, test } from "node:test";
import { POST } from "../app/api/careers/route";
import { MAX_RESUME_BYTES } from "../lib/careers";

const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };
type SentEmail = { to: string[] | string; reply_to: string; subject: string; html: string; attachments?: { filename: string; content: string }[] };
let sent: { email: SentEmail; key: string | null }[];
let failAt = 0;
let throwAt = 0;

beforeEach(() => {
  sent = [];
  failAt = 0;
  throwAt = 0;
  process.env.RESEND_API_KEY = "re_test_mock_only";
  process.env.EMAIL_FROM = "Annabel's <noreply@example.com>";
  process.env.INTERNAL_CONTACT_EMAIL = "school@example.com";
  process.env.SECONDARY_CONTACT_EMAIL = "school@example.com";
  globalThis.fetch = async (input, init) => {
    assert.equal(input, "https://api.resend.com/emails", "Tests must never send real email");
    sent.push({ email: JSON.parse(init!.body as string), key: new Headers(init?.headers).get("idempotency-key") });
    if (sent.length === throwAt) throw new Error("Simulated connection failure");
    return sent.length === failAt
      ? Response.json({ name: "validation_error", message: "Simulated rejection" }, { status: 422 })
      : Response.json({ id: `mock-${sent.length}` });
  };
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  process.env = { ...originalEnv };
});

function application(options: { filename?: string; content?: Uint8Array<ArrayBuffer> | string; consent?: boolean; website?: string; email?: string } = {}) {
  const form = new FormData();
  form.set("name", "Alex <Taylor>");
  form.set("email", options.email ?? "applicant@example.com");
  form.set("position", "Early years educator");
  form.set("message", "I enjoy supporting children's curiosity.");
  if (options.consent !== false) form.set("consent", "yes");
  if (options.website) form.set("website", options.website);
  form.set("resume", new File([options.content ?? "%PDF-1.4\nMock résumé\n%%EOF"], options.filename ?? "resume.pdf"));
  return new Request("https://annabels.ac.th/api/careers", { method: "POST", body: form });
}

test("delivers the résumé privately and sends a branded acknowledgement with reply addresses", async () => {
  const response = await POST(application());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, confirmationSent: true });
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[0].email.to, ["school@example.com"]);
  assert.equal(sent[0].email.reply_to, "applicant@example.com");
  assert.equal(sent[0].email.attachments?.[0].filename, "resume.pdf");
  assert.match(Buffer.from(sent[0].email.attachments![0].content, "base64").toString(), /^%PDF-/);
  assert.match(sent[0].email.html, /Alex &lt;Taylor&gt;/);
  assert.doesNotMatch(sent[0].email.html, /Alex <Taylor>/);
  assert.equal(sent[1].email.to, "applicant@example.com");
  assert.equal(sent[1].email.reply_to, "school@example.com");
  assert.equal(sent[1].email.attachments, undefined);
  assert.match(sent[1].email.subject, /received your application/);
  assert.match(sent[1].email.html, /Early years educator/);
  assert.notEqual(sent[0].key, sent[1].key);
  const firstKeys = sent.map(item => item.key);
  await POST(application());
  assert.deepEqual(sent.slice(2).map(item => item.key), firstKeys, "Retries must reuse Resend idempotency keys");
});

test("requires valid details and consent before sending anything", async () => {
  for (const request of [application({ consent: false }), application({ email: "bad-email" })]) {
    assert.equal((await POST(request)).status, 400);
  }
  assert.equal(sent.length, 0);
});

test("rejects empty, oversized, unsupported, and disguised files", async () => {
  for (const request of [
    application({ content: "" }),
    application({ content: new Uint8Array(MAX_RESUME_BYTES + 1) }),
    application({ filename: "resume.exe" }),
    application({ content: "<script>not a PDF</script>" }),
    application({ filename: "resume.docx", content: "PK\x03\x04not a Word document" }),
  ]) {
    const response = await POST(request);
    assert.ok([400, 413].includes(response.status));
  }
  assert.equal(sent.length, 0);
});

test("accepts DOC and DOCX signatures", async () => {
  for (const [filename, content] of [
    ["resume.doc", Buffer.from("d0cf11e0a1b11ae1", "hex")],
    ["resume.docx", Buffer.from("PK\x03\x04[Content_Types].xml word/document.xml")],
  ] as const) {
    assert.equal((await POST(application({ filename, content }))).status, 200);
  }
});

test("ignores honeypots and rejects cross-origin requests without sending mail", async () => {
  assert.equal((await POST(application({ website: "spam" }))).status, 200);
  const request = application();
  request.headers.set("origin", "https://other.example");
  assert.equal((await POST(request)).status, 403);
  assert.equal(sent.length, 0);
});

test("limits streamed request bodies even without Content-Length", async () => {
  const encoded = application({ content: new Uint8Array(MAX_RESUME_BYTES + 128 * 1024) });
  const request = new Request(encoded.url, {
    method: "POST", headers: encoded.headers, body: await encoded.arrayBuffer(),
  });
  assert.equal(request.headers.has("content-length"), false);
  assert.equal((await POST(request)).status, 413);
  assert.equal(sent.length, 0);
});

test("does not acknowledge applications that could not reach the school", async () => {
  failAt = 1;
  assert.equal((await POST(application())).status, 502);
  assert.equal(sent.length, 1);
});

test("preserves successful applications if the acknowledgement is rejected or throws", async () => {
  failAt = 2;
  assert.deepEqual(await (await POST(application())).json(), { ok: true, confirmationSent: false });
  sent = [];
  failAt = 0;
  throwAt = 2;
  assert.deepEqual(await (await POST(application())).json(), { ok: true, confirmationSent: false });
});

test("reports missing configuration without losing the applicant's form on the client", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(application())).status, 503);
  assert.equal(sent.length, 0);
});
