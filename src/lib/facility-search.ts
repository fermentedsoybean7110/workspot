import type { Amenity, Facility, PriceType } from "./facilities";

export type SortMode = "recommended" | "price";

type SearchConditions = {
  keyword: string;
  selectedAreas: string[];
  selectedAmenities: Amenity[];
  priceType: PriceType | null;
  maxPrice: number | null;
  sort: SortMode;
};

/**
 * キーワードと条件で施設を絞り込み、選択した順序に並べる。
 * @param {Facility[]} facilities 検索対象の施設。
 * @param {SearchConditions} conditions 検索と並び替えの条件。
 * @returns {Facility[]} 条件に合う施設。
 */
export function searchFacilities(facilities: Facility[], conditions: SearchConditions): Facility[] {
  const { keyword, selectedAreas, selectedAmenities, priceType, maxPrice, sort } = conditions;
  if (priceType === null && (maxPrice !== null || sort === "price")) {
    throw new Error("料金の絞り込み・並び替えには料金種別の選択が必要です。");
  }
  const normalizedKeyword = keyword.trim().toLocaleLowerCase("ja");
  const result = facilities.filter((facility) => {
    const matchesKeyword = !normalizedKeyword ||
      `${facility.name} ${facility.area} ${facility.summary}`.toLocaleLowerCase("ja").includes(normalizedKeyword);
    const matchesArea = selectedAreas.length === 0 || selectedAreas.includes(facility.area);
    const matchesAmenities = selectedAmenities.every((amenity) => facility.amenities.includes(amenity));
    const matchesPriceType = priceType === null || facility.priceType === priceType;
    const matchesPrice = maxPrice === null || (facility.priceFrom !== null && facility.priceFrom <= maxPrice);
    return matchesKeyword && matchesArea && matchesAmenities && matchesPriceType && matchesPrice;
  });

  return sort === "price" ? result.toSorted((a, b) => {
    if (a.priceFrom === null) return b.priceFrom === null ? 0 : 1;
    if (b.priceFrom === null) return -1;
    return a.priceFrom - b.priceFrom;
  }) : result;
}
