import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { isPageMediaRequest, mediaHeaders } from "@/lib/media-access";
import { isAiCrawler } from "@/lib/ai-crawlers";
import { legacyRedirect } from "@/lib/legacy-redirects";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname !== "/robots.txt" && isAiCrawler(request.headers.get("user-agent"))) {
    return new NextResponse(null, { status: 403, headers: { "Cache-Control": "private, no-store" } });
  }
  if (pathname === "/hero.mp4") {
    return isPageMediaRequest(request)
      ? NextResponse.next({ headers: mediaHeaders })
      : new NextResponse(null, { status: 403, headers: mediaHeaders });
  }
  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) {
    const legacy = legacyRedirect(pathname);
    if (!legacy) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = legacy.destination;
    const response = NextResponse.redirect(url, 308);
    if (legacy.locale) {
      response.cookies.set("locale", legacy.locale, {
        path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax",
      });
    }
    return response;
  }

  const isLogin = pathname === "/admin/login";
  const session = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );

  if (!session && !isLogin) {
    const url = new URL("/admin/login", request.url);
    if (pathname !== "/admin") url.searchParams.set("from", pathname);

    return NextResponse.redirect(url);
  }

  if (session && isLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
