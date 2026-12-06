import { notFound } from "next/navigation";
import { FacilityDetail } from "@/components/workspot/facility-detail";
import { mockFacilities } from "@/lib/facilities";

type FacilityPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * slugに対応するモック施設の詳細画面を表示する。
 * @param {FacilityPageProps} props slugを含むルートパラメータ。
 * @returns {Promise<React.JSX.Element>} 施設詳細ページ。該当施設がない場合は404を発生させる。
 */
export default async function FacilityPage({ params }: FacilityPageProps) {
  const { slug } = await params;
  const facility = mockFacilities.find((item) => item.slug === slug);

  if (!facility) {
    notFound();
  }

  const relatedFacilities = mockFacilities.filter((item) => item.id !== facility.id);

  return <FacilityDetail facility={facility} relatedFacilities={relatedFacilities} />;
}
