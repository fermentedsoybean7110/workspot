const FALLBACK_PATH = "/spaces";

/**
 * ログイン後の遷移先をアプリ内の既知の画面に限定する。
 * @param {string | null | undefined} value 指定された遷移先。
 * @returns {string} 安全な遷移先のパス。
 */
export function safeReturnPath(value: string | null | undefined): string {
  if (!value || value.length > 2048 || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return FALLBACK_PATH;
  }
  const url = new URL(value, "https://workspot.invalid");
  if (url.origin !== "https://workspot.invalid" || !/^\/(?:spaces(?:\/[a-zA-Z0-9_-]+)?|about)?$/.test(url.pathname)) {
    return FALLBACK_PATH;
  }
  return `${url.pathname}${url.search}`;
}
