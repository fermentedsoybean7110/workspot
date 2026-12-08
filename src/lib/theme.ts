export const THEME_KEY = "workspot:theme";
export type Theme = "light" | "dark";
export type ThemeSnapshot = Theme | "system-light" | "system-dark";

/**
 * 保存された設定と端末の設定から表示テーマを決める。
 * @param {string | null} stored 保存済みのテーマ。
 * @param {boolean} systemDark 端末がダーク表示を指定しているか。
 * @returns {ThemeSnapshot} 保存済みまたは端末に従うテーマ。
 */
export function resolveTheme(stored: string | null, systemDark: boolean): ThemeSnapshot {
  if (stored === "light" || stored === "dark") return stored;
  if (stored === null) return systemDark ? "system-dark" : "system-light";
  throw new Error("保存されたテーマ設定が不正です。");
}
