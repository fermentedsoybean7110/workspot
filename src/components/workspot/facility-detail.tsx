"use client";

import {
  ArrowUpRight,
  Banknote,
  CalendarDays,
  Check,
  ChevronLeft,
  Clock3,
  Heart,
  MapPin,
  TrainFront,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import type { Facility } from "@/lib/facilities";
import { useFavorite } from "@/lib/use-favorite";
import { FacilityCard } from "./facility-card";
import { FacilityImage } from "./facility-image";
import { SiteHeader } from "./site-header";

type FacilityDetailProps = {
  facility: Facility;
  relatedFacilities?: Facility[];
};

/**
 * 施設の詳細情報と関連施設を表示する。
 * @param {FacilityDetailProps} props 対象施設と任意の関連施設。
 * @returns {React.JSX.Element} 施設詳細画面。
 */
export function FacilityDetail({ facility, relatedFacilities = [] }: FacilityDetailProps) {
  const { isFavorite, disabled, error, toggle } = useFavorite(facility.id);

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />

      <main className="mx-auto max-w-[1120px] px-5 pb-20 pt-7 lg:px-8 lg:pt-10">
        <Link href="/spaces" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-brand-text">
          <ChevronLeft aria-hidden="true" size={16} />
          検索結果へ戻る
        </Link>

        <section className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <FacilityImage className="aspect-[4/3] rounded-2xl border border-line shadow-card" label={facility.name} imageUrl={facility.imageUrl} />

          <div className="pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="text-brand-text">{facility.area}</span>
              <span className="text-ink-500" aria-hidden="true">
                /
              </span>
              <span className="text-ink-500">{facility.category}</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-ink-950 sm:text-[40px] sm:leading-[1.15]">
              {facility.name}
            </h1>
            <p className="mt-4 text-sm leading-6 text-ink-500 sm:text-base sm:leading-7">{facility.summary}</p>

            <div className="mt-7 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
              <p className="text-xs font-semibold text-brand-text-strong">利用料金</p>
              <p className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-ink-950">{facility.price}</p>
              <p className="mt-1 text-xs text-ink-500">詳細な利用条件は施設公式サイトをご確認ください。</p>
            </div>

            <button
              type="button"
              onClick={toggle}
              disabled={disabled}
              aria-pressed={isFavorite}
              className={`mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                isFavorite
                  ? "border border-brand-100 bg-brand-50 text-brand-text-strong"
                  : "bg-brand-600 text-white shadow-lg shadow-brand-600/15 hover:bg-brand-700"
              }`}
            >
              <Heart aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} size={18} />
              {isFavorite ? "お気に入りに保存済み" : "お気に入りに保存"}
            </button>

            {error ? <p role="alert" className="mt-3 text-center text-xs text-danger">{error}</p> : null}
            <p className="mt-3 text-center text-[11px] text-ink-500">
              お気に入りはこのブラウザーに保存されます
            </p>
          </div>
        </section>

        {facility.galleryImageUrls && facility.galleryImageUrls.length > 0 ? (
          <section className="mt-10" aria-label="施設画像">
            <h2 className="text-lg font-bold text-ink-950">施設画像</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
              {facility.galleryImageUrls.map((imageUrl, index) => (
                <FacilityImage
                  key={`${imageUrl}-${index}`}
                  className="aspect-[4/3] rounded-xl"
                  label={`${facility.name} ${index + 1}枚目`}
                  imageUrl={imageUrl}
                />
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-10 grid gap-5 md:grid-cols-2" aria-label="施設の基本情報">
          <InfoCard title="基本情報">
            <InfoRow icon={<Clock3 size={17} />} label="営業時間">
              {facility.businessHours}
            </InfoRow>
            <InfoRow icon={<Banknote size={17} />} label="料金">
              {facility.price}
            </InfoRow>
            <InfoRow icon={<MapPin size={17} />} label="住所">
              {facility.address}
            </InfoRow>
            <InfoRow icon={<TrainFront size={17} />} label="アクセス">
              {facility.access}
            </InfoRow>
          </InfoCard>

          <InfoCard title="利用できる設備">
            <div className="grid grid-cols-2 gap-3">
              {facility.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2.5 rounded-xl bg-surface-muted px-3.5 py-3">
                  <span className="grid size-7 place-items-center rounded-lg bg-surface text-brand-text shadow-sm">
                    {amenity === "Wi-Fi" ? <Wifi aria-hidden="true" size={15} /> : <Check aria-hidden="true" size={15} />}
                  </span>
                  <span className="text-sm font-semibold text-ink-700">{amenity}</span>
                </div>
              ))}
            </div>
            {facility.website ? (
              <a
                href={facility.website}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-text hover:text-brand-text-strong"
              >
                公式サイトを見る
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            ) : null}
          </InfoCard>
        </section>

        <section className="mt-5 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-ink-950">施設について</h2>
          {facility.descriptionHtml !== undefined ? (
            <div className="mt-3 text-sm leading-7 text-ink-500 sm:text-[15px]" dangerouslySetInnerHTML={{ __html: facility.descriptionHtml }} />
          ) : (
            <p className="mt-3 text-sm leading-7 text-ink-500 sm:text-[15px]">{facility.description}</p>
          )}
          <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-xs text-ink-500">
            <CalendarDays aria-hidden="true" size={15} />
            情報確認日：{facility.updatedAt}
          </div>
        </section>

        {relatedFacilities.length > 0 ? (
          <section className="mt-12">
            <div className="mb-4">
              <p className="text-xs font-bold tracking-[0.14em] text-brand-text">NEARBY & SIMILAR</p>
              <h2 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-ink-950">ほかの作業場所も見る</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedFacilities.slice(0, 3).map((relatedFacility) => (
                <FacilityCard key={relatedFacility.id} facility={relatedFacility} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}

/**
 * 見出しと内容を施設情報用カードに表示する。
 * @param {{ title: string; children: React.ReactNode }} props カードの見出しと内容。
 * @returns {React.JSX.Element} 情報カード。
 */
function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
      <h2 className="text-base font-bold text-ink-950">{title}</h2>
      <div className="mt-5 space-y-4">{children}</div>
    </div>
  );
}

/**
 * 施設情報の項目名と値をアイコンと共に表示する。
 * @param {{ icon: React.ReactNode; label: string; children: React.ReactNode }} props アイコン、項目名、値。
 * @returns {React.JSX.Element} 施設情報の一行。
 */
function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-ink-500" aria-hidden="true">
        {icon}
      </span>
      <div>
        <dt className="text-[11px] font-bold text-ink-500">{label}</dt>
        <dd className="mt-0.5 text-sm leading-5 text-ink-700">{children}</dd>
      </div>
    </div>
  );
}
