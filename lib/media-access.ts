export const mediaHeaders = {
  "Cache-Control": "private, no-store",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, noimageindex, noarchive",
};

// Fetch Metadata is available even if a visitor suppresses their referrer.
export function isPageMediaRequest(request: Request) {
  if (request.headers.get("sec-fetch-mode") === "navigate") return false;
  const site = request.headers.get("sec-fetch-site");
  if (site !== null) return site === "same-origin";

  const referrer = request.headers.get("referer");
  return Boolean(referrer && URL.canParse(referrer) &&
    new URL(referrer).origin === new URL(request.url).origin);
}

export function mediaError(status: number) {
  return new Response(null, { status, headers: mediaHeaders });
}
