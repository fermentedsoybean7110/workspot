import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken } from "./crypto";
import { safeReturnPath } from "./paths";

export const SESSION_COOKIE = "workspot_session";

/**
 * 必須の認証設定を取得し、長さを検証する。引数なし。
 * @returns {{ password: string; secret: string }} 認証設定。
 */
export function getAuthSettings(): { password: string; secret: string } {
  const password = process.env.AUTH_PASSWORD;
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!password || password.length < 16 || Buffer.byteLength(password, "utf8") > 1024 ||
      !secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("認証用の環境変数が未設定または不正です。");
  }
  return { password, secret };
}

/**
 * セッションを検証し、未認証の場合はログイン画面へ移動する。
 * @param {string} returnPath ログイン後に戻る画面。
 * @returns {Promise<void>} 検証が成功した場合は戻り値なし。
 */
export async function requireSession(returnPath: string): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (token) {
    const { password, secret } = getAuthSettings();
    if (await verifySessionToken(token, secret, password)) return;
  }
  redirect(`/login?${new URLSearchParams({ next: safeReturnPath(returnPath) })}`);
}
