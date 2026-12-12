import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "astrovia_admin_session";
const ACCESS_PATH = "/admin-access";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The sign-in flow is intentionally reachable without a session. Every
  // other admin path is hidden behind a 404 until the visitor is signed in.
  if (pathname === ACCESS_PATH || pathname.startsWith(`${ACCESS_PATH}/`)) {
    return NextResponse.next();
  }

  if (request.cookies.get(SESSION_COOKIE)?.value) {
    return NextResponse.next();
  }

  const notFoundUrl = request.nextUrl.clone();
  notFoundUrl.pathname = "/404";
  notFoundUrl.search = "";

  return NextResponse.rewrite(notFoundUrl, { status: 404 });
}

export const config = {
  matcher: ["/admin/:path*", "/admin-access", "/admin-access/:path*"],
};
