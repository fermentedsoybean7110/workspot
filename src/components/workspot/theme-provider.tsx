"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { resolveTheme, THEME_KEY, type Theme, type ThemeSnapshot } from "@/lib/theme";

const THEME_CHANGED = "workspot:theme-changed";
type Snapshot = ThemeSnapshot | "pending" | "error-light" | "error-dark";
type ThemeContextValue = { theme: Theme; disabled: boolean; toggle: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * テーマの保存変更と端末の表示設定変更を購読する。
 * @param {() => void} notify 状態変更の通知先。
 * @returns {() => void} 購読解除関数。
 */
function subscribe(notify: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  /**
   * 他のタブでテーマ設定が変更された場合に通知する。
   * @param {StorageEvent} event ストレージの変更。
   * @returns {void} 戻り値なし。
   */
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === null) notify();
  };
  media.addEventListener("change", notify);
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGED, notify);
  return () => {
    media.removeEventListener("change", notify);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGED, notify);
  };
}

/**
 * 現在のテーマと保存状態を取得する。引数なし。
 * @returns {Snapshot} 表示テーマと保存状態。
 */
function getSnapshot(): Snapshot {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    return resolveTheme(window.localStorage.getItem(THEME_KEY), systemDark);
  } catch {
    return systemDark ? "error-dark" : "error-light";
  }
}

/**
 * サーバー描画時は端末の設定を待つ。引数なし。
 * @returns {Snapshot} 読み込み中の状態。
 */
function getServerSnapshot(): Snapshot {
  return "pending";
}

/**
 * ブラウザーのテーマ設定を画面全体に共有する。
 * @param {{ children: ReactNode }} props 表示する画面。
 * @returns {React.JSX.Element} テーマ設定を適用した画面。
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [saveError, setSaveError] = useState(false);
  const theme: Theme = snapshot.endsWith("dark") ? "dark" : "light";
  const readError = snapshot === "error-light" || snapshot === "error-dark";

  useEffect(() => {
    if (snapshot === "pending") return;
    if (snapshot === "light" || snapshot === "dark") {
      document.documentElement.dataset.theme = snapshot;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [snapshot]);

  /**
   * 選んだテーマを保存し、全画面へ適用する。引数なし。
   * @returns {void} 戻り値なし。
   */
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    try {
      window.localStorage.setItem(THEME_KEY, next);
      document.documentElement.dataset.theme = next;
      setSaveError(false);
      window.dispatchEvent(new Event(THEME_CHANGED));
    } catch {
      setSaveError(true);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, disabled: snapshot === "pending" || readError, toggle }}>
      {children}
      {readError || saveError ? (
        <p role="alert" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-lg border border-line bg-surface p-3 text-sm text-danger shadow-card">
          {readError
            ? "テーマ設定を読み込めません。ブラウザーの保存データや設定を確認してください。"
            : "テーマ設定を保存できませんでした。ブラウザーの保存設定を確認してください。"}
        </p>
      ) : null}
    </ThemeContext.Provider>
  );
}

/**
 * 共有されているテーマ設定を取得する。引数なし。
 * @returns {ThemeContextValue} テーマと切り替え操作。
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeProviderが必要です。");
  return context;
}
