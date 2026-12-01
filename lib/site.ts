/**
 * Canonical origin for the public site — no trailing slash.
 *
 * Everything that needs an absolute URL (sitemap, robots, canonical tags,
 * Open Graph images) derives it from here. Preview deployments can override it
 * with NEXT_PUBLIC_SITE_URL so they don't advertise production URLs.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://annabels.ac.th"
).replace(/\/$/, "");

/** Absolute URL for a site-relative path, e.g. absoluteUrl("/philosophy"). */
export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
