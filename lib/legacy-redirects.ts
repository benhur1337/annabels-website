import { locales, type Locale } from "@/i18n/config";

const replacements: Record<string, string> = {
  "/index.html": "/",
  "/location": "/contact",
  "/apply-for-a-job": "/careers",
  "/discovery": "/philosophy",
  "/creativity": "/philosophy",
};

const currentPages = new Set([
  "/", "/philosophy", "/history", "/curriculum", "/accreditation", "/contact", "/calendar",
  "/book-a-tour", "/playgroups", "/blog", "/careers", "/fun-run",
]);

/** Only redirect old pages with a relevant replacement; removed posts stay 404. */
export function legacyRedirect(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const locale = locales.includes(parts[0] as Locale) ? parts.shift() as Locale : undefined;
  const path = `/${parts.join("/")}`;
  const destination = replacements[path] ?? (locale && currentPages.has(path) ? path : undefined);
  return destination ? { destination, locale } : null;
}
