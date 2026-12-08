import sanitizeHtml from "sanitize-html";
import { z } from "zod";
import type { Facility } from "./facilities";

const nameReference = z.object({ name: z.string().min(1) });
const websiteSchema = z.url().refine((value) => {
  const url = new URL(value);
  return url.protocol === "https:" || url.protocol === "http:";
});
const imageSchema = z.url().refine((value) => {
  const url = new URL(value);
  return url.protocol === "https:" && url.hostname === "images.microcms-assets.io";
});

export const cmsFacilitySchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-zA-Z0-9_-]+$/),
  name: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  mainImage: z.object({ url: imageSchema }),
  gallery: z.array(z.object({ url: imageSchema })).optional(),
  area: nameReference,
  category: nameReference,
  amenities: z.array(nameReference).optional(),
  priceType: z.tuple([z.enum(["無料", "時間制", "日額", "月額"])]),
  priceMin: z.number().nonnegative().optional(),
  priceMax: z.number().nonnegative().optional(),
  priceNote: z.string().optional(),
  address: z.string().min(1),
  access: z.string().optional(),
  businessHours: z.string().optional(),
  websiteUrl: websiteSchema.optional(),
  featured: z.boolean().optional(),
  isPublished: z.boolean(),
  updatedSourceAt: z.iso.datetime({ offset: true }).optional(),
});

export const cmsOptionSchema = z.object({
  name: z.string().min(1),
  sortOrder: z.number().optional(),
});

type CmsFacility = z.infer<typeof cmsFacilitySchema>;

/**
 * CMSの施設データを画面表示用の形式に変換する。
 * @param {CmsFacility} content 検証済みのCMS施設データ。
 * @returns {Facility} 画面表示用の施設データ。
 */
export function mapCmsFacility(content: CmsFacility): Facility {
  const priceType = content.priceType[0];
  const priceFrom = priceType === "無料" ? 0 : content.priceMin ?? null;
  const unit = { 無料: "", 時間制: "時間制 ", 日額: "日額 ", 月額: "月額 " }[priceType];
  const price = priceType === "無料"
    ? "無料"
    : priceFrom === null
      ? "料金はお問い合わせください"
      : `${unit}${priceFrom.toLocaleString("ja-JP")}円${content.priceMax !== undefined ? `〜${content.priceMax.toLocaleString("ja-JP")}円` : "〜"}`;

  return {
    id: content.id,
    slug: content.slug,
    name: content.name,
    summary: content.summary,
    description: "",
    descriptionHtml: sanitizeHtml(content.description),
    imageUrl: content.mainImage.url,
    galleryImageUrls: content.gallery?.map((image) => image.url) ?? [],
    area: content.area.name,
    category: content.category.name,
    amenities: (content.amenities ?? []).map((amenity) => amenity.name),
    price: content.priceNote ? `${price}（${content.priceNote}）` : price,
    priceType,
    priceFrom,
    address: content.address,
    access: content.access || "情報なし",
    businessHours: content.businessHours || "情報なし",
    updatedAt: content.updatedSourceAt
      ? new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric" }).format(new Date(content.updatedSourceAt))
      : "未確認",
    website: content.websiteUrl,
    featured: content.featured,
  };
}
