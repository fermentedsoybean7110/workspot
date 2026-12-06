import { ImageIcon } from "lucide-react";

type FacilityImageProps = {
  className?: string;
  label: string;
};

/**
 * 施設画像の代わりとなるプレースホルダーを表示する。
 * @param {FacilityImageProps} props 施設名と任意のスタイルクラス。
 * @returns {React.JSX.Element} 画像プレースホルダー。
 */
export function FacilityImage({ className = "", label }: FacilityImageProps) {
  return (
    <div
      className={`placeholder-grid relative overflow-hidden ${className}`}
      role="img"
      aria-label={`${label}の画像プレースホルダー`}
    >
      <div className="placeholder-shine absolute inset-0" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-12 items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 text-xs font-medium text-ink-500 shadow-sm backdrop-blur">
          <ImageIcon aria-hidden="true" size={16} />
          Photo placeholder
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-950/10 to-transparent" />
    </div>
  );
}
