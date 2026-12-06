"use client";

import { ArrowRight, Heart, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Facility } from "@/lib/facilities";
import { FacilityImage } from "./facility-image";

type FacilityCardProps = {
  facility: Facility;
};

/**
 * 施設の概要、設備、料金と詳細へのリンクをカードに表示する。
 * @param {FacilityCardProps} props 表示対象の施設。
 * @returns {React.JSX.Element} 施設カード。
 */
export function FacilityCard({ facility }: FacilityCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="interactive-card group overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="relative">
        <FacilityImage className="aspect-[16/9]" label={facility.name} />
        {facility.featured ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-700 shadow-sm">
            おすすめ
          </span>
        ) : null}
        <button
          type="button"
          className={`absolute right-4 top-4 grid size-9 place-items-center rounded-full shadow-sm transition-colors ${
            isFavorite ? "bg-brand-600 text-white" : "bg-white/95 text-ink-500 hover:text-brand-600"
          }`}
          aria-label={isFavorite ? `${facility.name}をお気に入りから削除` : `${facility.name}をお気に入りに追加`}
          aria-pressed={isFavorite}
          onClick={() => setIsFavorite((current) => !current)}
        >
          <Heart aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} size={17} />
        </button>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ink-500">
          <MapPin aria-hidden="true" size={13} />
          <span>{facility.area}</span>
          <span aria-hidden="true">・</span>
          <span>{facility.category}</span>
        </div>
        <h3 className="text-[17px] font-bold leading-6 tracking-[-0.02em] text-ink-950">{facility.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-ink-500">{facility.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="設備">
          {facility.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity} className="rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-ink-700">
              {amenity}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
          <div>
            <p className="text-[11px] font-medium text-ink-500">利用料金</p>
            <p className="mt-0.5 text-sm font-bold text-ink-950">{facility.price}</p>
          </div>
          <Link
            href={`/spaces/${facility.slug}`}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            詳細を見る
            <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
