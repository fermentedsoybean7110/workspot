"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { mockFacilities, type Amenity } from "@/lib/facilities";
import { Button, Input, Select } from "@/components/ui/controls";
import { FacilityCard } from "./facility-card";
import { FacilityFilters } from "./facility-filters";
import { SiteHeader } from "./site-header";

type SortMode = "recommended" | "price";

/**
 * モック施設の検索、絞り込み、並び替えを行う一覧画面を表示する。引数なし。
 * @returns {React.JSX.Element} 施設一覧画面。
 */
export function SpacesScreen() {
  const [keyword, setKeyword] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sort, setSort] = useState<SortMode>("recommended");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const activeFilterCount = selectedAreas.length + selectedAmenities.length + (maxPrice === null ? 0 : 1);

  const facilities = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLocaleLowerCase("ja");
    const result = mockFacilities.filter((facility) => {
      const matchesKeyword =
        !normalizedKeyword ||
        `${facility.name} ${facility.area} ${facility.summary}`.toLocaleLowerCase("ja").includes(normalizedKeyword);
      const matchesArea = selectedAreas.length === 0 || selectedAreas.includes(facility.area);
      const matchesAmenities = selectedAmenities.every((amenity) => facility.amenities.includes(amenity));
      const matchesPrice = maxPrice === null || facility.priceFrom <= maxPrice;
      return matchesKeyword && matchesArea && matchesAmenities && matchesPrice;
    });

    return sort === "price" ? result.toSorted((a, b) => a.priceFrom - b.priceFrom) : result;
  }, [keyword, maxPrice, selectedAmenities, selectedAreas, sort]);

  /**
   * キーワードと絞り込み条件を初期状態に戻す。引数なし。
   * @returns {void} 戻り値なし。
   */
  const resetFilters = () => {
    setKeyword("");
    setSelectedAreas([]);
    setSelectedAmenities([]);
    setMaxPrice(null);
  };

  const filters = (
    <FacilityFilters
      selectedAreas={selectedAreas}
      selectedAmenities={selectedAmenities}
      maxPrice={maxPrice}
      onAreasChange={setSelectedAreas}
      onAmenitiesChange={setSelectedAmenities}
      onMaxPriceChange={setMaxPrice}
      onReset={resetFilters}
    />
  );

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />

      <main className="mx-auto max-w-[1320px] px-5 pb-20 pt-9 lg:px-8 lg:pt-12">
        <section className="max-w-2xl">
          <p className="mb-2 text-xs font-bold tracking-[0.16em] text-brand-600">TOKYO WORKSPACES</p>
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
            id="facility-search"
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="施設名、エリア、キーワードで検索"
            className="pl-12"
          />
        </div>

        <div className="mt-9 flex items-center justify-between gap-3 lg:hidden">
          <Button
            variant="secondary"
            onClick={() => setShowMobileFilters(true)}
            aria-haspopup="dialog"
          >
            <SlidersHorizontal aria-hidden="true" size={16} />
            条件
            {activeFilterCount > 0 ? (
              <span className="grid size-5 place-items-center rounded-full bg-brand-600 text-[11px] text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>
          <SortSelect value={sort} onChange={setSort} />
        </div>

        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[264px_minmax(0,1fr)]">
          <div className="hidden lg:block">{filters}</div>

          <section aria-label="施設検索結果">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-lg font-bold text-ink-950">
                  <span className="text-brand-600">{facilities.length}</span>件の作業場所
                </h2>
                <p className="mt-1 text-xs text-ink-500">東京23区内の施設を表示しています</p>
              </div>
              <div className="hidden lg:block">
                <SortSelect value={sort} onChange={setSort} />
              </div>
            </div>

            {facilities.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {facilities.map((facility) => (
                  <FacilityCard key={facility.id} facility={facility} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600">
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

      {showMobileFilters ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="施設の検索条件">
          <button
            type="button"
            className="absolute inset-0 bg-ink-950/35"
            onClick={() => setShowMobileFilters(false)}
            aria-label="検索条件を閉じる"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-canvas p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-end">
              <button
                type="button"
                className="grid size-9 place-items-center rounded-full bg-white text-ink-500 shadow-sm"
                onClick={() => setShowMobileFilters(false)}
                aria-label="検索条件を閉じる"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            {filters}
            <button
              type="button"
              className="mt-4 h-12 w-full rounded-xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/20"
              onClick={() => setShowMobileFilters(false)}
            >
              {facilities.length}件の施設を見る
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * 施設一覧の並び替え方法を選択する。
 * @param {{ value: SortMode; onChange: (value: SortMode) => void }} props 選択値と変更時のコールバック。
 * @returns {React.JSX.Element} 並び替え選択欄。
 */
function SortSelect({ value, onChange }: { value: SortMode; onChange: (value: SortMode) => void }) {
  return (
    <label className="flex items-center gap-2 text-xs font-medium text-ink-500">
      <span className="sr-only sm:not-sr-only">並び替え</span>
      <Select
        value={value}
        onChange={(event) => onChange(event.target.value as SortMode)}
      >
        <option value="recommended">おすすめ順</option>
        <option value="price">料金が安い順</option>
      </Select>
    </label>
  );
}
