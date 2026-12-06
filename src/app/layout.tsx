import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workspot",
  description: "条件に合う作業場所を、短時間で見つける",
};

/**
 * 全ページ共通のHTMLと本文を表示する。
 * @param {Readonly<{ children: ReactNode }>} props ページの内容。
 * @returns {React.JSX.Element} ルートレイアウト。
 */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
