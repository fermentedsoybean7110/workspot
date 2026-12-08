import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken } from "@/lib/auth/crypto";
import { safeReturnPath } from "@/lib/auth/paths";
import { getAuthSettings, SESSION_COOKIE } from "@/lib/auth/session";

/**
 * 未認証リクエストをログイン画面へ誘導する。
 * @param {NextRequest} request 受信したリクエスト。
 * @returns {Promise<NextResponse>} 認証済みの場合は続行、それ以外はリダイレクト。
 */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/login" || pathname === "/api/auth/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    const { password, secret } = getAuthSettings();
    if (await verifySessionToken(token, secret, password)) return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", safeReturnPath(`${pathname}${search}`));
  const response = NextResponse.redirect(loginUrl);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
