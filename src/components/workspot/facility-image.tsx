import { ImageIcon } from "lucide-react";
import Image from "next/image";

type FacilityImageProps = {
  className?: string;
  label: string;
  imageUrl?: string;
};

/**
 * 施設画像またはプレースホルダーを表示する。
 * @param {FacilityImageProps} props 施設名、画像URLと任意のスタイルクラス。
 * @returns {React.JSX.Element} 施設画像。
 */
export function FacilityImage({ className = "", label, imageUrl }: FacilityImageProps) {
  if (imageUrl) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={imageUrl} alt={`${label}の画像`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" unoptimized />
      </div>
    );
  }

  return (
    <div
      className={`placeholder-grid relative overflow-hidden ${className}`}
      role="img"
      aria-label={`${label}の画像プレースホルダー`}
    >
      <div className="placeholder-shine absolute inset-0" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-12 items-center gap-2 rounded-full border border-line bg-surface/90 px-4 text-xs font-medium text-ink-500 shadow-sm backdrop-blur">
          <ImageIcon aria-hidden="true" size={16} />
          Photo placeholder
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-950/10 to-transparent" />
    </div>
  );
}
