import { SpacesScreen } from "@/components/workspot/spaces-screen";
import { requireSession } from "@/lib/auth/session";
import { getFacilities, getFilterOptions } from "@/lib/microcms";

/**
 * CMSの施設と検索条件を取得して一覧を表示する。引数なし。
 * @returns {Promise<React.JSX.Element>} 施設一覧ページ。
 */
export default async function SpacesPage() {
  await requireSession("/spaces");
  const [facilities, options] = await Promise.all([getFacilities(), getFilterOptions()]);
  return <SpacesScreen facilities={facilities} areas={options.areas} amenities={options.amenities} />;
}
