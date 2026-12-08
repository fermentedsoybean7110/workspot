"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Amenity, Facility, PriceType } from "@/lib/facilities";
import { searchFacilities, type SortMode } from "@/lib/facility-search";
import { Button, Input, Select } from "@/components/ui/controls";
import { FacilityCard } from "./facility-card";
import { FacilityFilters } from "./facility-filters";
import { SiteHeader } from "./site-header";

type SpacesScreenProps = {
  facilities: Facility[];
  areas: string[];
  amenities: Amenity[];
};

/**
 * 施設の検索、絞り込み、並び替えを行う一覧画面を表示する。
 * @param {SpacesScreenProps} props 施設と検索条件の選択肢。
 * @returns {React.JSX.Element} 施設一覧画面。
 */
export function SpacesScreen({ facilities: allFacilities, areas, amenities }: SpacesScreenProps) {
  const [keyword, setKeyword] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);
  const [priceType, setPriceType] = useState<PriceType | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sort, setSort] = useState<SortMode>("recommended");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    /**
     * デスクトップ表示に変わった場合はモバイル用ダイアログを閉じる。
     * @param {MediaQueryListEvent} event 画面幅の変更。
     * @returns {void} 戻り値なし。
     */
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches && dialogRef.current?.open) dialogRef.current.close();
    };
    desktop.addEventListener("change", handleViewportChange);
    return () => desktop.removeEventListener("change", handleViewportChange);
  }, []);

  const activeFilterCount = selectedAreas.length + selectedAmenities.length +
    (priceType === null ? 0 : 1) + (maxPrice === null ? 0 : 1);

  const facilities = useMemo(() => searchFacilities(allFacilities, {
    keyword, selectedAreas, selectedAmenities, priceType, maxPrice, sort,
  }), [allFacilities, keyword, maxPrice, priceType, selectedAmenities, selectedAreas, sort]);

  /**
   * キーワードと絞り込み条件を初期状態に戻す。引数なし。
   * @returns {void} 戻り値なし。
   */
  const resetFilters = () => {
    setKeyword("");
    setSelectedAreas([]);
    setSelectedAmenities([]);
    setPriceType(null);
    setMaxPrice(null);
    setSort("recommended");
  };

  /**
   * 料金種別を変更し、以前の種別の上限額を解除する。
   * @param {PriceType | null} value 選択した料金種別。
   * @returns {void} 戻り値なし。
   */
  const changePriceType = (value: PriceType | null) => {
    setPriceType(value);
    setMaxPrice(null);
    if (value === null) setSort("recommended");
  };

  /**
   * モバイル検索条件をモーダルとして開く。引数なし。
   * @returns {void} 戻り値なし。
   */
  const openMobileFilters = () => {
    const dialog = dialogRef.current;
    const closeButton = closeButtonRef.current;
    if (!dialog || !closeButton) throw new Error("検索条件ダイアログを開けません。");
    if (!dialog.open) {
      dialog.showModal();
      setShowMobileFilters(true);
      closeButton.focus();
    }
  };

  /**
   * モバイル検索条件を閉じる。引数なし。
   * @returns {void} 戻り値なし。
   */
  const closeMobileFilters = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  /**
   * ダイアログ終了後に元の操作位置へフォーカスを戻す。引数なし。
   * @returns {void} 戻り値なし。
   */
  const restoreFiltersFocus = () => {
    if (dialogRef.current?.open) return;
    setShowMobileFilters(false);
    const trigger = filtersButtonRef.current;
    if (trigger && trigger.getClientRects().length > 0) {
      trigger.focus();
    } else {
      searchInputRef.current?.focus();
    }
  };

  /**
   * Escapeキーで閉じ、Tabキーでダイアログの先頭と末尾を循環する。
   * @param {KeyboardEvent<HTMLDialogElement>} event キーボードイベント。
   * @returns {void} 戻り値なし。
   */
  const trapDialogFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeMobileFilters();
      return;
    }
    if (event.key !== "Tab") return;
    const dialog = event.currentTarget;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    )).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const active = document.activeElement;
    const outside = active === dialog || !dialog.contains(active);
    if (event.shiftKey && (active === first || outside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || outside)) {
      event.preventDefault();
      first.focus();
    }
  };

  /**
   * ダイアログの背景をクリックした場合に閉じる。
   * @param {MouseEvent<HTMLDialogElement>} event クリックイベント。
   * @returns {void} 戻り値なし。
   */
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      closeMobileFilters();
    }
  };

  const filters = (
    <FacilityFilters
      areas={areas}
      amenities={amenities}
      selectedAreas={selectedAreas}
      selectedAmenities={selectedAmenities}
      priceType={priceType}
      maxPrice={maxPrice}
      onAreasChange={setSelectedAreas}
      onAmenitiesChange={setSelectedAmenities}
      onPriceTypeChange={changePriceType}
      onMaxPriceChange={setMaxPrice}
      onReset={resetFilters}
    />
  );

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />

      <main className="mx-auto max-w-[1320px] px-5 pb-20 pt-9 lg:px-8 lg:pt-12">
        <section className="max-w-2xl">
          <p className="mb-2 text-xs font-bold tracking-[0.16em] text-brand-text">TOKYO WORKSPACES</p>
          <h1 className="text-3xl font-bold tracking-[-0.04em] text-ink-950 sm:text-[38px] sm:leading-tight">
            今日、働きたい場所を見つけよう。
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink-500 sm:text-base">
            東京都内のコワーキング・カフェ・公共施設から、必要な設備と料金で絞り込めます。
          </p>
        </section>

        <div className="relative mt-7 max-w-3xl">
          <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" size={19} />
          <label htmlFor="facility-search" className="sr-only">
            施設名、エリア、キーワードで検索
          </label>
          <Input
            ref={searchInputRef}
            id="facility-search"
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="施設名、エリア、キーワードで検索"
            className="pl-12"
          />
        </div>

        <div className="mt-9 flex items-start justify-between gap-3 lg:hidden">
          <Button
            ref={filtersButtonRef}
            variant="secondary"
            onClick={openMobileFilters}
            aria-haspopup="dialog"
            aria-controls={dialogId}
            aria-expanded={showMobileFilters}
          >
            <SlidersHorizontal aria-hidden="true" size={16} />
            条件
            {activeFilterCount > 0 ? (
              <span className="grid size-5 place-items-center rounded-full bg-brand-600 text-[11px] text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>
          <SortSelect value={sort} priceType={priceType} onChange={setSort} />
        </div>

        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[264px_minmax(0,1fr)]">
          <div className="hidden lg:block">{filters}</div>

          <section aria-label="施設検索結果">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-lg font-bold text-ink-950">
                  <span className="text-brand-text">{facilities.length}</span>件の作業場所
                </h2>
                <p className="mt-1 text-xs text-ink-500">東京都内の施設を表示しています</p>
              </div>
              <div className="hidden lg:block">
                <SortSelect value={sort} priceType={priceType} onChange={setSort} />
              </div>
            </div>

            {facilities.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {facilities.map((facility) => (
                  <FacilityCard key={facility.id} facility={facility} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-full bg-brand-50 text-brand-text">
                  <Search aria-hidden="true" size={21} />
                </div>
                <h3 className="mt-4 font-bold text-ink-950">条件に合う施設が見つかりません</h3>
                <p className="mt-2 text-sm text-ink-500">条件を少なくするか、検索語を変更してください。</p>
                <Button
                  onClick={resetFilters}
                  className="mt-5"
                >
                  条件をリセット
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-modal="true"
        aria-label="施設の検索条件"
        onClose={restoreFiltersFocus}
        onKeyDown={trapDialogFocus}
        onClick={closeOnBackdrop}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[88vh] w-full max-w-none overflow-y-auto rounded-t-3xl border-0 bg-canvas p-4 shadow-2xl backdrop:bg-black/50 lg:hidden"
      >
        <div className="mb-3 flex items-center justify-end">
          <button
            ref={closeButtonRef}
            type="button"
            className="grid size-9 place-items-center rounded-full bg-surface text-ink-500 shadow-sm"
            onClick={closeMobileFilters}
            aria-label="検索条件を閉じる"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        {filters}
        <button
          type="button"
          className="mt-4 h-12 w-full rounded-xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/20"
          onClick={closeMobileFilters}
        >
          {facilities.length}件の施設を見る
        </button>
      </dialog>
    </div>
  );
}

/**
 * 施設一覧の並び替え方法を選択する。
 * @param {{ value: SortMode; priceType: PriceType | null; onChange: (value: SortMode) => void }} props 選択値、料金種別と変更時のコールバック。
 * @returns {React.JSX.Element} 並び替え選択欄。
 */
function SortSelect({ value, priceType, onChange }: { value: SortMode; priceType: PriceType | null; onChange: (value: SortMode) => void }) {
  const descriptionId = useId();
  return (
    <div>
      <label className="flex items-center gap-2 text-xs font-medium text-ink-500">
        <span className="sr-only sm:not-sr-only">並び替え</span>
        <Select
          value={value}
          aria-describedby={descriptionId}
          onChange={(event) => onChange(event.target.value === "price" && priceType !== null ? "price" : "recommended")}
        >
          <option value="recommended">おすすめ順</option>
          <option value="price" disabled={priceType === null}>料金が安い順</option>
        </Select>
      </label>
      <p id={descriptionId} className="mt-1 text-[11px] text-ink-500">
        {priceType === null ? "料金種別を選ぶと料金順にできます" : "選択中の料金種別内で比較します"}
      </p>
    </div>
  );
}
