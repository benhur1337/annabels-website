import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

/**
 * Re-generated at most once an hour so newly published posts appear without a
 * redeploy, while Google Search Console still hits a cached response.
 */
export const revalidate = 3600;

/**
 * Last time the copy on the static pages actually changed. Bump this when you
 * edit those pages — a <lastmod> that moves on every crawl is noise Google
 * learns to ignore.
 */
const PAGES_UPDATED = new Date("2026-09-03T00:00:00.000Z");

/**
 * The evergreen pages. The site serves one URL per page and switches language
 * from a cookie, so there are no per-locale URLs to declare as alternates.
 */
const staticRoutes = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/philosophy", changeFrequency: "yearly", priority: 0.8 },
  { path: "/history", changeFrequency: "yearly", priority: 0.7 },
  { path: "/curriculum", changeFrequency: "yearly", priority: 0.8 },
  { path: "/accreditation", changeFrequency: "yearly", priority: 0.8 },
  { path: "/book-a-tour", changeFrequency: "yearly", priority: 0.8 },
  { path: "/calendar", changeFrequency: "monthly", priority: 0.7 },
  { path: "/playgroups", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/fun-run", changeFrequency: "monthly", priority: 0.7 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.6 },
] as const satisfies ReadonlyArray<{
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}>;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // A database hiccup shouldn't take the whole sitemap down — the static pages
  // are the ones that matter most for indexing.
  const posts = await getPublishedPosts().catch(() => []);

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const newestPost = postEntries
    .map((entry) => entry.lastModified as Date)
    .sort((a, b) => b.getTime() - a.getTime())[0];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified:
        route.path === "/fun-run"
          ? new Date("2026-11-24T00:00:00.000Z")
          : route.path === "/careers"
          ? new Date("2026-10-27T00:00:00.000Z")
          : route.path === "/playgroups"
          ? new Date("2026-10-05T00:00:00.000Z")
          : PAGES_UPDATED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    {
      url: absoluteUrl("/blog"),
      // The listing is only as fresh as its newest post.
      lastModified: newestPost ?? PAGES_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...postEntries,
  ];
}
