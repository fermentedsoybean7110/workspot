"use client";

import { RotateCcw } from "lucide-react";
import { useId } from "react";
import { Button, Checkbox } from "@/components/ui/controls";
import type { Amenity, PriceType } from "@/lib/facilities";

type FacilityFiltersProps = {
  areas: string[];
  amenities: Amenity[];
  selectedAreas: string[];
  selectedAmenities: Amenity[];
  priceType: PriceType | null;
  maxPrice: number | null;
  onAreasChange: (areas: string[]) => void;
  onAmenitiesChange: (amenities: Amenity[]) => void;
  onPriceTypeChange: (priceType: PriceType | null) => void;
  onMaxPriceChange: (maxPrice: number | null) => void;
  onReset: () => void;
};

/**
 * 配列に値があれば除外し、なければ追加した新しい配列を返す。
 * @template {string} T 選択値の型。
 * @param {T[]} values 現在の選択値。
 * @param {T} value 切り替える値。
 * @returns {T[]} 更新後の選択値。
 */
function toggleValue<T extends string>(values: T[], value: T) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

/**
 * エリア、設備、料金の絞り込み条件を表示する。
 * @param {FacilityFiltersProps} props 選択中の条件と変更・リセット用コールバック。
 * @returns {React.JSX.Element} 検索条件パネル。
 */
export function FacilityFilters({
  areas,
  amenities,
  selectedAreas,
  selectedAmenities,
  priceType,
  maxPrice,
  onAreasChange,
  onAmenitiesChange,
  onPriceTypeChange,
  onMaxPriceChange,
  onReset,
}: FacilityFiltersProps) {
  const priceTypeName = useId();
  const priceName = useId();
  return (
    <aside className="rounded-2xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-ink-950">検索条件</h2>
        <Button
          variant="text"
          onClick={onReset}
        >
          <RotateCcw aria-hidden="true" size={12} />
          リセット
        </Button>
      </div>

      <fieldset className="mt-6 border-t border-line pt-5">
        <legend className="mb-3 text-sm font-bold text-ink-700">エリア</legend>
        <div className="space-y-2.5">
          {areas.map((area) => (
            <label key={area} className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
              <Checkbox
                checked={selectedAreas.includes(area)}
                onChange={() => onAreasChange(toggleValue(selectedAreas, area))}
              />
              {area}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-line pt-5">
        <legend className="mb-3 text-sm font-bold text-ink-700">設備</legend>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 lg:grid-cols-1">
          {amenities.map((amenity) => (
            <label key={amenity} className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
              <Checkbox
                checked={selectedAmenities.includes(amenity)}
                onChange={() => onAmenitiesChange(toggleValue(selectedAmenities, amenity))}
              />
              {amenity}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-line pt-5">
        <legend className="mb-3 text-sm font-bold text-ink-700">料金種別</legend>
        <div className="space-y-2.5">
          {([
            { label: "指定なし", value: null },
            { label: "無料", value: "無料" },
            { label: "時間制", value: "時間制" },
            { label: "日額", value: "日額" },
            { label: "月額", value: "月額" },
          ] satisfies { label: string; value: PriceType | null }[]).map((option) => (
            <label key={option.label} className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
              <input
                type="radio"
                name={priceTypeName}
                className="size-4 accent-brand-600"
                checked={priceType === option.value}
                onChange={() => onPriceTypeChange(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {priceType !== null && priceType !== "無料" ? (
        <fieldset className="mt-6 border-t border-line pt-5">
          <legend className="mb-3 text-sm font-bold text-ink-700">料金の目安</legend>
          <p className="mb-3 text-xs leading-5 text-ink-500">
            {priceType === "時間制"
              ? "時間制の利用時間は施設ごとに異なる場合があります。"
              : "選択した料金種別の最低額で比較します。"}
          </p>
          <div className="space-y-2.5">
            {[
              { label: "指定なし", value: null },
              { label: "1,000円以下", value: 1000 },
              { label: "1,500円以下", value: 1500 },
              { label: "2,500円以下", value: 2500 },
            ].map((option) => (
              <label key={option.label} className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
                <input
                  type="radio"
                  name={priceName}
                  className="size-4 accent-brand-600"
                  checked={maxPrice === option.value}
                  onChange={() => onMaxPriceChange(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
    </aside>
  );
}
