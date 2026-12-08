import assert from "node:assert/strict";
import test from "node:test";
import { cmsFacilitySchema, mapCmsFacility } from "../src/lib/cms-mapping.ts";

const facility = {
  id: "facility-1",
  slug: "test-workspace",
  name: "テスト施設",
  summary: "概要",
  description: "<p>施設情報</p><script>alert('unsafe')</script>",
  mainImage: { url: "https://images.microcms-assets.io/assets/example/image.png" },
  area: { name: "渋谷区" },
  category: { name: "コワーキングスペース" },
  amenities: [{ name: "Wi-Fi" }],
  priceType: ["無料"],
  address: "東京都渋谷区",
  isPublished: true,
};

test("CMSの必須・任意項目を画面表示に変換し、HTMLを安全に扱う", () => {
  const result = mapCmsFacility(cmsFacilitySchema.parse(facility));
  assert.equal(result.priceType, "無料");
  assert.equal(result.priceFrom, 0);
  assert.equal(result.price, "無料");
  assert.deepEqual(result.amenities, ["Wi-Fi"]);
  assert.equal(result.updatedAt, "未確認");
  assert.equal(result.website, undefined);
  assert.equal(result.descriptionHtml, "<p>施設情報</p>");
});

test("料金未登録は無料扱いせず、登録済みの料金と単位を表示する", () => {
  const unknownPrice = mapCmsFacility(cmsFacilitySchema.parse({ ...facility, priceType: ["時間制"] }));
  assert.equal(unknownPrice.priceFrom, null);
  assert.equal(unknownPrice.price, "料金はお問い合わせください");

  const paid = mapCmsFacility(cmsFacilitySchema.parse({
    ...facility, priceType: ["日額"], priceMin: 1200, priceMax: 2000, priceNote: "税込",
  }));
  assert.equal(paid.price, "日額 1,200円〜2,000円（税込）");
});

test("施設画像を順番どおり変換し、未登録の場合は空にする", () => {
  const first = "https://images.microcms-assets.io/assets/example/one.jpg";
  const second = "https://images.microcms-assets.io/assets/example/two.jpg";
  const withGallery = cmsFacilitySchema.parse({ ...facility, gallery: [{ url: first }, { url: second }] });
  assert.deepEqual(mapCmsFacility(withGallery).galleryImageUrls, [first, second]);
  assert.deepEqual(mapCmsFacility(cmsFacilitySchema.parse(facility)).galleryImageUrls, []);
  assert.deepEqual(mapCmsFacility(cmsFacilitySchema.parse({ ...facility, gallery: [] })).galleryImageUrls, []);
  assert.equal(cmsFacilitySchema.safeParse({ ...facility, gallery: [{ url: "https://example.com/image.png" }] }).success, false);
});

test("危険なURLや不正な必須データは拒否する", () => {
  assert.equal(cmsFacilitySchema.safeParse({ ...facility, websiteUrl: "javascript:alert(1)" }).success, false);
  assert.equal(cmsFacilitySchema.safeParse({ ...facility, mainImage: { url: "https://example.com/image.png" } }).success, false);
  assert.equal(cmsFacilitySchema.safeParse({ ...facility, area: null }).success, false);
});
