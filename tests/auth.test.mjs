import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { SignJWT } from "jose";
import { createSessionToken, passwordsMatch, verifySessionToken } from "../src/lib/auth/crypto.ts";
import { isAllowedOrigin } from "../src/lib/auth/origin.ts";
import { safeReturnPath } from "../src/lib/auth/paths.ts";

const secret = "local-test-secret-not-for-production";
const password = "local-test-password-not-for-production";

test("共通パスワードを正確に比較する", () => {
  assert.equal(passwordsMatch(password, password), true);
  assert.equal(passwordsMatch("wrong", password), false);
  assert.equal(passwordsMatch(`${password} `, password), false);
});

test("署名済みセッションを検証し、鍵の変更や改ざんを拒否する", async () => {
  const token = await createSessionToken(secret, password);
  assert.equal(await verifySessionToken(token, secret, password), true);
  assert.equal(await verifySessionToken(token, `${secret}-rotated`, password), false);
  assert.equal(await verifySessionToken(token, secret, `${password}-rotated`), false);
  const parts = token.split(".");
  parts[1] = `${parts[1]}A`;
  assert.equal(await verifySessionToken(parts.join("."), secret, password), false);
  assert.equal(await verifySessionToken("invalid", secret, password), false);
});

test("期限切れのセッションは拒否する", async () => {
  const key = createHmac("sha256", secret).update(password).digest();
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("workspot")
    .setAudience("workspot-demo")
    .setIssuedAt(1)
    .setExpirationTime(2)
    .sign(key);
  assert.equal(await verifySessionToken(token, secret, password), false);
});

test("ログイン後の遷移先をアプリ内の既知の画面に制限する", () => {
  assert.equal(safeReturnPath("/spaces/test-workspace?area=tokyo"), "/spaces/test-workspace?area=tokyo");
  assert.equal(safeReturnPath("/about"), "/about");
  for (const unsafe of ["https://example.com", "//example.com", "/\\example.com", "/api/auth/login", "/spaces/%2fexample"]) {
    assert.equal(safeReturnPath(unsafe), "/spaces");
  }
});

test("ログイン要求は同一ホストに限定し、本番ではHTTPSを必須にする", () => {
  assert.equal(isAllowedOrigin("http://127.0.0.1:3000", "127.0.0.1:3000", false), true);
  assert.equal(isAllowedOrigin("https://example.com", "example.com", true), true);
  assert.equal(isAllowedOrigin("http://example.com", "example.com", true), false);
  assert.equal(isAllowedOrigin("https://other.example.com", "example.com", true), false);
  assert.equal(isAllowedOrigin(null, "example.com", true), false);
  assert.equal(isAllowedOrigin("not-a-url", "example.com", true), false);
});
