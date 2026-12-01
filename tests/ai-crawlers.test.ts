import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import robots from "../app/robots";
import { aiCrawlers } from "../lib/ai-crawlers";
import { config, proxy } from "../proxy";

function request(path: string, agent: string) {
  return new NextRequest(new URL(path, "https://annabels.ac.th"), {
    headers: { "user-agent": agent, "sec-fetch-site": "same-origin" },
  });
}

test("declared AI clients can read the policy and receive 403 across the site", async () => {
  const rules = robots().rules;
  assert.ok(Array.isArray(rules));
  const blocked = rules.find((rule) => rule.disallow === "/")?.userAgent;
  assert.ok(Array.isArray(blocked));
  for (const agent of aiCrawlers) {
    assert.ok(blocked.includes(agent));
    assert.equal((await proxy(request("/robots.txt", agent))).status, 200);
    for (const path of ["/", "/blog/story", "/prospectus", "/media/photos/hero.webp", "/downloads/calendar.pdf", "/api/inquiries", "/_next/static/chunks/example.js"]) {
      assert.ok(unstable_doesMiddlewareMatch({ config, url: path }));
      const response = await proxy(request(path, `Mozilla/5.0 (compatible; ${agent.toLowerCase()}/1.0)`));
      assert.equal(response.status, 403);
      assert.match(response.headers.get("cache-control")!, /no-store/);
    }
  }
});

test("regular browsers, search crawlers and near-matching tokens can load pages", async () => {
  for (const agent of ["Mozilla/5.0", "Googlebot/2.1", "bingbot/2.0", "Applebot/1.0", "not-GPTBot/1.0"]) {
    assert.equal((await proxy(request("/playgroups", agent))).headers.get("x-middleware-next"), "1");
  }
});
