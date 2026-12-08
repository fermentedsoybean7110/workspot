import "server-only";
import { z } from "zod";
import { cmsFacilitySchema, cmsOptionSchema, mapCmsFacility } from "./cms-mapping";
import type { Facility } from "./facilities";

const MAX_CONTENTS = 100;
const REVALIDATE_SECONDS = 3600;

/**
 * 公開コンテンツを上限付きでmicroCMSから取得する。
 * @param {string} endpoint 対象APIのエンドポイント。
 * @param {z.ZodType<T>} schema コンテンツの検証スキーマ。
 * @param {string | undefined} filter microCMSの絞り込み条件。
 * @returns {Promise<T[]>} 検証済みコンテンツの配列。
 */
async function getContents<T>(endpoint: string, schema: z.ZodType<T>, filter?: string): Promise<T[]> {
  const domain = process.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.MICROCMS_API_KEY;
  if (!domain || !/^[a-z0-9-]+$/.test(domain) || !apiKey) {
    throw new Error("microCMSの環境変数が未設定または不正です。");
  }

  const params = new URLSearchParams({ limit: String(MAX_CONTENTS), depth: "2" });
  if (filter) params.set("filters", filter);
  const response = await fetch(`https://${domain}.microcms.io/api/v1/${endpoint}?${params}`, {
    headers: { "X-MICROCMS-API-KEY": apiKey },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!response.ok) {
    throw new Error(`microCMSの${endpoint}取得に失敗しました（HTTP ${response.status}）。`);
  }

  const result = z.object({ contents: z.array(schema), totalCount: z.number().int().nonnegative() }).parse(await response.json());
  if (result.totalCount > MAX_CONTENTS || result.contents.length !== result.totalCount) {
    throw new Error(`microCMSの${endpoint}は取得上限または取得件数を確認してください。`);
  }
  return result.contents;
}

/**
 * 公開対象の施設を取得し、画面用データに変換する。引数なし。
 * @returns {Promise<Facility[]>} 公開施設の配列。
 */
export async function getFacilities(): Promise<Facility[]> {
  const contents = await getContents("facilities", cmsFacilitySchema, "isPublished[equals]true");
  if (contents.some((content) => !content.isPublished)) {
    throw new Error("microCMSから非表示の施設が返されました。");
  }
  if (new Set(contents.map((content) => content.slug)).size !== contents.length) {
    throw new Error("施設のスラッグが重複しています。");
  }
  return contents.map(mapCmsFacility);
}

/**
 * CMSのエリアと設備を表示順に取得する。引数なし。
 * @returns {Promise<{ areas: string[]; amenities: string[] }>} 検索条件の選択肢。
 */
export async function getFilterOptions(): Promise<{ areas: string[]; amenities: string[] }> {
  const [areas, amenities] = await Promise.all([
    getContents("areas", cmsOptionSchema),
    getContents("amenities", cmsOptionSchema),
  ]);
  const names = (items: z.infer<typeof cmsOptionSchema>[]) =>
    items.toSorted((a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER))
      .map((item) => item.name);
  return { areas: names(areas), amenities: names(amenities) };
}
