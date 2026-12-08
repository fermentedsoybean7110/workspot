import { NextResponse, type NextRequest } from "next/server";
import { createSessionToken, passwordsMatch, SESSION_SECONDS } from "@/lib/auth/crypto";
import { isAllowedOrigin } from "@/lib/auth/origin";
import { safeReturnPath } from "@/lib/auth/paths";
import { getAuthSettings, SESSION_COOKIE } from "@/lib/auth/session";

const MAX_BODY_BYTES = 4096;

/**
 * フォーム本文をサイズ上限付きで読み取る。
 * @param {NextRequest} request ログインリクエスト。
 * @returns {Promise<string | null>} 本文。上限を超えた場合はnull。
 */
async function readFormBody(request: NextRequest): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return body + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

/**
 * 共通パスワードを検証して署名済みCookieを発行する。
 * @param {NextRequest} request ログインフォームの送信内容。
 * @returns {Promise<NextResponse>} ログイン結果。
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (process.env.NODE_ENV === "production" && process.env.AUTH_RATE_LIMIT_CONFIRMED !== "true") {
    console.error("ログイン試行制限の確認が完了していません。");
    return new NextResponse("ログインは現在利用できません。", { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  if (!isAllowedOrigin(request.headers.get("origin"), request.headers.get("host"), process.env.NODE_ENV === "production")) {
    return new NextResponse("不正なリクエストです。", { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/x-www-form-urlencoded") {
    return new NextResponse("不正なリクエストです。", { status: 415, headers: { "Cache-Control": "no-store" } });
  }
  const body = await readFormBody(request);
  if (body === null) {
    return new NextResponse("入力内容が大きすぎます。", { status: 413, headers: { "Cache-Control": "no-store" } });
  }
  const form = new URLSearchParams(body);
  if (form.getAll("password").length !== 1 || form.getAll("next").length > 1) {
    return new NextResponse("不正なリクエストです。", { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  const returnPath = safeReturnPath(form.get("next"));
  const { password, secret } = getAuthSettings();
  const submitted = form.get("password") ?? "";
  if (Buffer.byteLength(submitted, "utf8") > 1024 || !passwordsMatch(submitted, password)) {
    const params = new URLSearchParams({ next: returnPath, error: "invalid" });
    return new NextResponse(null, {
      status: 303,
      headers: { Location: `/login?${params}`, "Cache-Control": "no-store" },
    });
  }

  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: returnPath, "Cache-Control": "no-store" },
  });
  response.cookies.set(SESSION_COOKIE, await createSessionToken(secret, password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return response;
}
