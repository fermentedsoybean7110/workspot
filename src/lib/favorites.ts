export const FAVORITES_KEY = "workspot:favorites";

type FavoritesStorage = Pick<Storage, "getItem" | "setItem">;

/**
 * ブラウザーに保存された施設IDを検証して読み取る。
 * @param {FavoritesStorage} storage お気に入りの保存先。
 * @returns {string[]} 保存済みの施設ID。
 */
export function readFavorites(storage: FavoritesStorage): string[] {
  const raw = storage.getItem(FAVORITES_KEY);
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || !parsed.every((id) => typeof id === "string" && id.length > 0)) {
    throw new Error("お気に入りの保存データが不正です。");
  }
  return parsed;
}

/**
 * 施設IDの保存状態を切り替える。
 * @param {FavoritesStorage} storage お気に入りの保存先。
 * @param {string} id 切り替える施設ID。
 * @returns {void} 戻り値なし。
 */
export function toggleFavorite(storage: FavoritesStorage, id: string): void {
  const current = readFavorites(storage);
  const next = current.includes(id) ? current.filter((value) => value !== id) : [...current, id];
  storage.setItem(FAVORITES_KEY, JSON.stringify(next));
}
