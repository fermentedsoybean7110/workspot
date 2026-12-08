import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/workspot/theme-provider";
import { THEME_KEY } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workspot",
  description: "条件に合う作業場所を、短時間で見つける",
  robots: { index: false, follow: false },
};

const themeInitScript = `try {
  const value = localStorage.getItem(${JSON.stringify(THEME_KEY)});
  if (value === "light" || value === "dark") document.documentElement.dataset.theme = value;
  else if (value !== null) console.error("保存されたテーマ設定が不正です。");
} catch {
  console.error("テーマ設定を読み込めません。");
}`;

/**
 * 全ページ共通のHTMLと本文を表示する。
 * @param {Readonly<{ children: ReactNode }>} props ページの内容。
 * @returns {React.JSX.Element} ルートレイアウト。
 */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
