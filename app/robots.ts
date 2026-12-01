import type { MetadataRoute } from "next";
import { aiCrawlers } from "@/lib/ai-crawlers";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{
      userAgent: "*",
      allow: "/",
      // Nothing behind the admin login or the API routes belongs in an index.
      disallow: ["/admin", "/api/", "/media/", "/hero.mp4"],
    }, {
      // Google and Apple use robots-only tokens for their downstream AI usage.
      userAgent: [...aiCrawlers, "Google-Extended", "Applebot-Extended", "__usage_ai-training"],
      disallow: "/",
    }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
