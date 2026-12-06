import { Compass, Menu, Sun } from "lucide-react";
import Link from "next/link";

/**
 * 共通ヘッダーとナビゲーションを表示する。引数なし。
 * @returns {React.JSX.Element} サイトヘッダー。
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/90 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 lg:px-8">
        <Link href="/spaces" className="flex items-center gap-2.5" aria-label="Workspot ホーム">
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/20">
            <Compass aria-hidden="true" size={19} strokeWidth={2.3} />
          </span>
          <span className="text-[19px] font-bold tracking-[-0.03em] text-ink-950">Workspot</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-500 md:flex" aria-label="メインナビゲーション">
          <Link className="text-ink-950" href="/spaces" aria-current="page">
            施設を探す
          </Link>
          <Link className="transition-colors hover:text-ink-950" href="/about">
            Workspotについて
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-white text-ink-500 transition-colors hover:bg-slate-50 hover:text-ink-950"
            aria-label="テーマを切り替える"
          >
            <Sun aria-hidden="true" size={17} />
          </button>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-white text-ink-500 md:hidden"
            aria-label="メニューを開く"
          >
            <Menu aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
