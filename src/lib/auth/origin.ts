/**
 * ログインフォームのOriginとリクエスト先のホストを照合する。
 * @param {string | null} origin リクエストのOriginヘッダー。
 * @param {string | null} host リクエストのHostヘッダー。
 * @param {boolean} production 本番環境かどうか。
 * @returns {boolean} 同一オリジンからの許可された送信の場合はtrue。
 */
export function isAllowedOrigin(origin: string | null, host: string | null, production: boolean): boolean {
  if (!origin || !host || !URL.canParse(origin)) return false;
  const url = new URL(origin);
  const allowedProtocol = production ? url.protocol === "https:" : ["http:", "https:"].includes(url.protocol);
  return url.origin === origin && url.host === host.toLowerCase() && allowedProtocol;
}
