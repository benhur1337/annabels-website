import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import sharp from "sharp";
import { GET } from "../app/media/[collection]/[file]/route";
import { blogMedia } from "../lib/blog-media";

const base = "https://annabels.ac.th";
function photo(headers: HeadersInit, collection = "photos", file = "hero.webp") {
  return GET(new Request(base + "/media/" + collection + "/" + file, { headers }), {
    params: Promise.resolve({ collection, file }),
  });
}

test("media is available on school pages and blocked for direct and cross-origin requests", async () => {
  for (const headers of [
    {}, { referer: "invalid" }, { referer: "https://annabels.ac.th.example.org/" },
    { "sec-fetch-site": "cross-site", referer: base }, { "sec-fetch-site": "none" },
    { "sec-fetch-site": "same-origin", "sec-fetch-mode": "navigate" },
  ] as HeadersInit[]) {
    const response = await photo(headers);
    assert.equal(response.status, 403);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(await response.text(), "");
  }
  for (const headers of [{ "sec-fetch-site": "same-origin" }, { referer: base + "/playgroups" }] as HeadersInit[]) {
    const response = await photo(headers);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/webp");
    assert.equal(response.headers.get("cross-origin-resource-policy"), "same-origin");
    assert.match(response.headers.get("x-robots-tag")!, /noindex/);
  }
  for (const [collection, file] of [["photos", "../hero.webp"], ["private-media-source", "hero.jpg"], ["photos", "absent.webp"]]) {
    assert.equal((await photo({ referer: base }, collection, file)).status, 404);
  }
});

test("published display assets exclude camera metadata and have no public-file aliases", async () => {
  for (const alias of ["actual-images", "hero.jpg", "learning.jpg", "photos", "playgroups"]) {
    assert.equal(existsSync("public/images/" + alias), false);
  }
  assert.equal(existsSync("public/prospectus-assets"), false);
  assert.ok(existsSync("public/images/fun-run-promptpay.png"));
  for (const collection of ["photos", "playgroups", "prospectus"]) {
    for (const file of readdirSync("media/" + collection).filter(name => name.endsWith(".webp"))) {
      const info = await sharp("media/" + collection + "/" + file).metadata();
      assert.equal(info.exif, undefined, file);
      assert.equal(info.xmp, undefined, file);
      assert.equal(info.iptc, undefined, file);
      assert.ok(info.width <= 1600 && info.height <= 1600, file);
    }
  }
});

test("published posts show only display paths for legacy and private uploads", () => {
  const legacy = "https://4yll3lhgm8.ufs.sh/f/old_key";
  const post = {
    slug: "garden", coverImage: legacy,
    content: '<p>At school</p><img alt="An &amp; B" src="' + legacy + '"><img src="/admin/post-image/new-key"><img src="https://elsewhere.example/x" srcset="https://elsewhere.example/x 2x">',
  };
  const media = blogMedia(post);
  assert.deepEqual([...media.keys], [["cover", "old_key"], ["0", "old_key"], ["1", "new-key"]]);
  assert.equal(media.coverImage, "/media/posts/garden/cover");
  assert.match(media.content, /alt="An &amp; B" src="\/media\/posts\/garden\/0"/);
  assert.match(media.content, /src="\/media\/posts\/garden\/1"/);
  assert.doesNotMatch(media.content, /ufs\.sh|old_key|new-key|srcset|elsewhere/);
  assert.equal(media.content.match(/<canvas class="photo-overlay"/g)?.length, 2);
  assert.doesNotMatch(blogMedia(post, true).content, /photo-overlay/);
  assert.equal(blogMedia(post, true).coverImage, "/admin/post-image/old_key");
});
