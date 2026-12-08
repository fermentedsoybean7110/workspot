"use client";

import { Button } from "@/components/ui/controls";

/**
 * 施設情報の取得エラーと再試行操作を表示する。
 * @param {{ reset: () => void }} props エラーからの再試行関数。
 * @returns {React.JSX.Element} エラー画面。
 */
export default function SpacesError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-5 py-20 text-center">
      <h1 className="text-xl font-bold text-ink-950">施設情報を読み込めませんでした</h1>
      <p className="mt-3 text-sm text-ink-500">時間をおいてもう一度お試しください。</p>
      <Button className="mt-6" onClick={reset}>再試行</Button>
    </main>
  );
}
