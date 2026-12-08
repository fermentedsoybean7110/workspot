import { notFound } from "next/navigation";
import { FacilityDetail } from "@/components/workspot/facility-detail";
import { requireSession } from "@/lib/auth/session";
import { getFacilities } from "@/lib/microcms";

type FacilityPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * slugに対応する公開施設の詳細画面を表示する。
 * @param {FacilityPageProps} props slugを含むルートパラメータ。
 * @returns {Promise<React.JSX.Element>} 施設詳細ページ。該当施設がない場合は404を発生させる。
 */
export default async function FacilityPage({ params }: FacilityPageProps) {
  const { slug } = await params;
  await requireSession(`/spaces/${encodeURIComponent(slug)}`);
  const facilities = await getFacilities();
  const facility = facilities.find((item) => item.slug === slug);

  if (!facility) {
    notFound();
  }

  const relatedFacilities = facilities.filter((item) => item.id !== facility.id);

  return <FacilityDetail facility={facility} relatedFacilities={relatedFacilities} />;
}
