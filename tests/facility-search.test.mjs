import assert from "node:assert/strict";
import test from "node:test";
import { searchFacilities } from "../src/lib/facility-search.ts";

const facilities = [
  { id: "hour-high", name: "時間制A", area: "渋谷区", summary: "", amenities: ["Wi-Fi"], priceType: "時間制", priceFrom: 1500 },
  { id: "day", name: "日額", area: "渋谷区", summary: "", amenities: ["Wi-Fi"], priceType: "日額", priceFrom: 500 },
  { id: "hour-unknown", name: "時間制B", area: "渋谷区", summary: "", amenities: ["Wi-Fi"], priceType: "時間制", priceFrom: null },
  { id: "hour-low", name: "時間制C", area: "渋谷区", summary: "", amenities: ["Wi-Fi"], priceType: "時間制", priceFrom: 1000 },
  { id: "free", name: "無料", area: "新宿区", summary: "", amenities: [], priceType: "無料", priceFrom: 0 },
];
const base = { keyword: "", selectedAreas: [], selectedAmenities: [], priceType: null, maxPrice: null, sort: "recommended" };

test("料金種別を指定しない場合はすべての種別を表示する", () => {
  assert.equal(searchFacilities(facilities, base).length, 5);
  assert.throws(() => searchFacilities(facilities, { ...base, sort: "price" }), /料金種別/);
  assert.throws(() => searchFacilities(facilities, { ...base, maxPrice: 1000 }), /料金種別/);
});

test("選択した種別内だけで価格を比較し、不明な価格を最後に置く", () => {
  const ids = searchFacilities(facilities, { ...base, priceType: "時間制", sort: "price" }).map((item) => item.id);
  assert.deepEqual(ids, ["hour-low", "hour-high", "hour-unknown"]);
  const bounded = searchFacilities(facilities, { ...base, priceType: "時間制", maxPrice: 1000 }).map((item) => item.id);
  assert.deepEqual(bounded, ["hour-low"]);
});

test("無料の選択と他の検索条件を組み合わせる", () => {
  const free = searchFacilities(facilities, { ...base, priceType: "無料", selectedAreas: ["新宿区"] });
  assert.deepEqual(free.map((item) => item.id), ["free"]);
  const excluded = searchFacilities(facilities, { ...base, priceType: "無料", selectedAmenities: ["Wi-Fi"] });
  assert.equal(excluded.length, 0);
});
