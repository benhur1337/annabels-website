import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import { proxy } from "../proxy";

test("old pages redirect permanently to their relevant replacements", async () => {
  for (const [source, destination] of [
    ["/index.html", "/"], ["/location", "/contact"],
    ["/apply-for-a-job", "/careers"], ["/discovery", "/philosophy"],
    ["/creativity", "/philosophy"], ["/th", "/"],
    ["/th/calendar", "/calendar"], ["/ja/philosophy", "/philosophy"],
    ["/ja/contact", "/contact"], ["/th/contact", "/contact"],
    ["/th/discovery", "/philosophy"], ["/ja/discovery", "/philosophy"],
    ["/th/location", "/contact"], ["/ja/location", "/contact"],
    ["/ja/creativity", "/philosophy"], ["/ja/apply-for-a-job", "/careers"],
  ]) {
    const response = await proxy(new NextRequest(`https://www.annabels.ac.th${source}?ref=search`));
    assert.equal(response.status, 308, source);
    assert.equal(response.headers.get("location"), `https://www.annabels.ac.th${destination}?ref=search`, source);
  }
});

test("localized redirects preserve the visitor's language", async () => {
  const response = await proxy(new NextRequest("https://annabels.ac.th/ja/contact"));
  assert.equal(response.cookies.get("locale")?.value, "ja");
  assert.match(response.headers.get("set-cookie")!, /Path=\//);
});

test("deleted content and current pages are not redirected to irrelevant pages", async () => {
  for (const path of ["/post/november-newsletter", "/ja/community", "/community", "/careers", "/ja/missing-page"]) {
    const response = await proxy(new NextRequest(`https://annabels.ac.th${path}`));
    assert.equal(response.headers.get("location"), null, path);
    assert.equal(response.headers.get("x-middleware-next"), "1", path);
  }
});

test("the public redirect branch leaves admin authentication enforced", async () => {
  const response = await proxy(new NextRequest("https://annabels.ac.th/admin/posts/new"));
  assert.equal(response.status, 307);
  const location = new URL(response.headers.get("location")!);
  assert.equal(location.pathname, "/admin/login");
  assert.equal(location.searchParams.get("from"), "/admin/posts/new");
  const login = await proxy(new NextRequest("https://annabels.ac.th/admin/login"));
  assert.equal(login.headers.get("location"), null);
});
