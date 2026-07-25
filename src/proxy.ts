import { NextRequest, NextResponse } from "next/server";
import { ADMIN_TOKEN_COOKIE, ADMIN_HOME_PATH, ADMIN_LOGIN_PATH } from "@/lib/admin/auth/constants";

export function proxy(request: NextRequest) {
  const isLoginPage = request.nextUrl.pathname === ADMIN_LOGIN_PATH;
  const token = request.cookies.get(ADMIN_TOKEN_COOKIE)?.value;

  if (!token && !isLoginPage) {
    const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (token && isLoginPage) {
    return NextResponse.redirect(new URL(ADMIN_HOME_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
