import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { LAST_SPREAD, pageImage, pagesForSpread, prospectusPages, prospectusSource, spreadForPage } from "../lib/prospectus";

test("the booklet presents every page once, with single front and back covers", () => {
  const spreads = Array.from({ length: LAST_SPREAD + 1 }, (_, i) => pagesForSpread(i));
  assert.deepEqual(spreads[0], [null, 0]);
  assert.deepEqual(spreads.at(-1), [prospectusPages.length - 1, null]);
  assert.deepEqual(spreads.flat().filter((n) => n !== null), prospectusPages.map((_, i) => i));
  for (const [page] of prospectusPages.entries()) {
    assert.ok(pagesForSpread(spreadForPage(page)).includes(page));
    assert.ok(existsSync(pageImage(page).slice(1)), `Missing artwork for page ${page + 1}`);
  }
});

test("each turn has artwork on both sides of the moving sheet", () => {
  for (let i = 0; i < LAST_SPREAD; i++) {
    assert.notEqual(pagesForSpread(i)[1], null);
    assert.notEqual(pagesForSpread(i + 1)[0], null);
  }
});

test("the organized PDF order is preserved exactly, including its three wide spreads", () => {
  assert.equal(prospectusPages.length, 20);
  assert.equal(prospectusSource.length, prospectusPages.length);
  assert.deepEqual(prospectusSource.map((page) => page.sourcePage), [
    1, 2, 3, 4, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
  ]);
  for (const spread of [3, 4, 5]) {
    const [left, right] = pagesForSpread(spread).map((page) => prospectusSource[page!]);
    assert.equal(left.sourcePage, right.sourcePage);
    assert.equal(left.half, "left");
    assert.equal(right.half, "right");
  }
  assert.deepEqual(pagesForSpread(2).map((page) => prospectusPages[page!]), [
    "Curriculum & Prime Areas of Learning", "Specific Areas of Learning",
  ]);
  assert.ok(pagesForSpread(4).every((page) => prospectusPages[page!].startsWith("Reggio Emilia Inspiration")));
});
