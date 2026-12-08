"use client";

import { Compass, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useTheme } from "./theme-provider";

/**
 * 共通ヘッダーとナビゲーションを表示する。引数なし。
 * @returns {React.JSX.Element} サイトヘッダー。
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, disabled: themeDisabled, toggle: toggleTheme } = useTheme();
  const menuId = useId();
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    let menuHadFocus = false;
    /**
     * 直前にフォーカスされた要素がモバイルメニュー内かを記録する。
     * @param {FocusEvent} event フォーカスイベント。
     * @returns {void} 戻り値なし。
     */
    const handleFocusChange = (event: FocusEvent) => {
      const target = event.target;
      menuHadFocus = target instanceof Node &&
        (target === menuButtonRef.current || Boolean(mobileNavRef.current?.contains(target)));
    };
    /**
     * デスクトップ表示ではモバイルメニューを閉じ、必要ならフォーカスを移す。
     * @param {MediaQueryListEvent} event 画面幅の変更。
     * @returns {void} 戻り値なし。
     */
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      const active = document.activeElement;
      if (active === menuButtonRef.current || mobileNavRef.current?.contains(active) ||
          (active === document.body && document.hasFocus() && menuHadFocus)) {
        desktopNavRef.current?.querySelector("a")?.focus();
      }
      setMenuOpen(false);
    };
    document.addEventListener("focusin", handleFocusChange);
    desktop.addEventListener("change", handleViewportChange);
    return () => {
      document.removeEventListener("focusin", handleFocusChange);
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, []);

  /**
   * Escapeキーでメニューを閉じ、操作ボタンにフォーカスを戻す。
   * @param {KeyboardEvent<HTMLElement>} event キーボードイベント。
   * @returns {void} 戻り値なし。
   */
  const handleMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && menuOpen) {
      event.preventDefault();
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/90 bg-surface/95 backdrop-blur" onKeyDown={handleMenuKeyDown}>
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 lg:px-8">
        <Link href="/spaces" className="flex items-center gap-2.5" aria-label="Workspot ホーム" onClick={() => setMenuOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/20">
            <Compass aria-hidden="true" size={19} strokeWidth={2.3} />
          </span>
          <span className="text-[19px] font-bold tracking-[-0.03em] text-ink-950">Workspot</span>
        </Link>

        <nav ref={desktopNavRef} className="hidden items-center gap-8 text-sm font-medium text-ink-500 md:flex" aria-label="メインナビゲーション">
          <Link className={pathname === "/spaces" ? "text-ink-950" : "transition-colors hover:text-ink-950"} href="/spaces" aria-current={pathname === "/spaces" ? "page" : undefined}>
            施設を探す
          </Link>
          <Link className={pathname === "/about" ? "text-ink-950" : "transition-colors hover:text-ink-950"} href="/about" aria-current={pathname === "/about" ? "page" : undefined}>
            Workspotについて
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-ink-500 transition-colors hover:bg-surface-muted hover:text-ink-950 disabled:opacity-60"
            aria-label={theme === "light" ? "ダークモードに切り替える" : "ライトモードに切り替える"}
            disabled={themeDisabled}
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon aria-hidden="true" size={17} /> : <Sun aria-hidden="true" size={17} />}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-ink-500 md:hidden"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>
      <nav
        ref={mobileNavRef}
        id={menuId}
        aria-label="モバイルナビゲーション"
        hidden={!menuOpen}
        className="border-t border-line px-5 py-3 text-sm font-medium text-ink-700 md:hidden"
      >
        <Link
          href="/spaces"
          aria-current={pathname === "/spaces" ? "page" : undefined}
          className="block rounded-lg px-3 py-3 hover:bg-surface-muted"
          onClick={() => setMenuOpen(false)}
        >
          施設を探す
        </Link>
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          className="block rounded-lg px-3 py-3 hover:bg-surface-muted"
          onClick={() => setMenuOpen(false)}
        >
          Workspotについて
        </Link>
      </nav>
    </header>
  );
}
