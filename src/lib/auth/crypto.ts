import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { SignJWT, errors, jwtVerify } from "jose";

const SESSION_SECONDS = 8 * 60 * 60;

/**
 * 共通パスワードを固定長のハッシュで比較する。
 * @param {string} submitted 入力されたパスワード。
 * @param {string} expected 設定されたパスワード。
 * @returns {boolean} パスワードが一致する場合はtrue。
 */
export function passwordsMatch(submitted: string, expected: string): boolean {
  const submittedHash = createHash("sha256").update(submitted, "utf8").digest();
  const expectedHash = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(submittedHash, expectedHash);
}

/**
 * 署名鍵をパスワードとシークレットから導出する。
 * @param {string} secret セッション署名用のシークレット。
 * @param {string} password 共通パスワード。
 * @returns {Uint8Array} セッション署名鍵。
 */
function sessionKey(secret: string, password: string): Uint8Array {
  return createHmac("sha256", secret).update(password, "utf8").digest();
}

/**
 * 有効期限付きの署名済みセッションを発行する。
 * @param {string} secret セッション署名用のシークレット。
 * @param {string} password 共通パスワード。
 * @returns {Promise<string>} 署名済みセッショントークン。
 */
export async function createSessionToken(secret: string, password: string): Promise<string> {
  return new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer("workspot")
    .setAudience("workspot-demo")
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(sessionKey(secret, password));
}

/**
 * セッションの署名、有効期限と用途を検証する。
 * @param {string} token 検証するセッショントークン。
 * @param {string} secret セッション署名用のシークレット。
 * @param {string} password 共通パスワード。
 * @returns {Promise<boolean>} 有効なセッションの場合はtrue。
 */
export async function verifySessionToken(token: string, secret: string, password: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, sessionKey(secret, password), {
      algorithms: ["HS256"],
      issuer: "workspot",
      audience: "workspot-demo",
      requiredClaims: ["exp", "iat"],
    });
    return payload.authenticated === true;
  } catch (error) {
    if (error instanceof errors.JOSEError) return false;
    throw error;
  }
}

export { SESSION_SECONDS };
