"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { FAVORITES_KEY, readFavorites, toggleFavorite } from "./favorites";

const FAVORITES_CHANGED = "workspot:favorites-changed";
type FavoriteStatus = "loading" | "saved" | "not-saved" | "unavailable";

/**
 * 同一画面と別タブのお気に入り変更を購読する。
 * @param {() => void} notify 状態変更の通知先。
 * @returns {() => void} 購読解除関数。
 */
function subscribe(notify: () => void): () => void {
  /**
   * 他のタブから保存内容が変更された場合に通知する。
   * @param {StorageEvent} event ストレージの変更。
   * @returns {void} 戻り値なし。
   */
  const handleStorage = (event: StorageEvent) => {
    if (event.key === FAVORITES_KEY || event.key === null) notify();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(FAVORITES_CHANGED, notify);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(FAVORITES_CHANGED, notify);
  };
}

/**
 * サーバー描画時は保存状態の読み込みを待つ。引数なし。
 * @returns {FavoriteStatus} 読み込み中の状態。
 */
function getServerSnapshot(): FavoriteStatus {
  return "loading";
}

/**
 * 施設のお気に入り状態と保存操作を提供する。
 * @param {string} id 対象施設のID。
 * @returns お気に入り状態、操作可否、エラーと切り替え操作。
 */
export function useFavorite(id: string) {
  const [saveError, setSaveError] = useState(false);
  const getSnapshot = useCallback((): FavoriteStatus => {
    try {
      return readFavorites(window.localStorage).includes(id) ? "saved" : "not-saved";
    } catch {
      return "unavailable";
    }
  }, [id]);
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /**
   * 保存が成功した場合だけ変更を各表示に通知する。引数なし。
   * @returns {void} 戻り値なし。
   */
  const toggle = () => {
    try {
      toggleFavorite(window.localStorage, id);
      setSaveError(false);
      window.dispatchEvent(new Event(FAVORITES_CHANGED));
    } catch {
      setSaveError(true);
    }
  };

  return {
    isFavorite: status === "saved",
    disabled: status === "loading" || status === "unavailable",
    error: status === "unavailable"
      ? "お気に入りを読み込めません。ブラウザーの保存データや設定を確認してください。"
      : saveError ? "お気に入りを保存できませんでした。ブラウザーの保存設定を確認してください。" : null,
    toggle,
  };
}
