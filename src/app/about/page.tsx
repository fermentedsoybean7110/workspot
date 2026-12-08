import { ArrowRight, Compass, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/workspot/site-header";
import { requireSession } from "@/lib/auth/session";

/**
 * Workspotの概要と掲載情報を表示する。引数なし。
 * @returns {Promise<React.JSX.Element>} サービス紹介画面。
 */
export default async function AboutPage() {
  await requireSession("/about");
  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />
      <main className="mx-auto max-w-[960px] px-5 pb-20 pt-12 lg:px-8 lg:pt-16">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-brand-text">ABOUT WORKSPOT</p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.045em] text-ink-950">
            作業場所探しを、もっとシンプルに。
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-500">
            Workspotは、東京都内のコワーキングスペースやカフェなどを、エリア・設備・料金の条件から
            短時間で比較できるワークスペース検索サービスです。
          </p>
        </div>

        <section className="mt-12 grid gap-5 sm:grid-cols-3" aria-label="Workspotの特徴">
          <Feature
            icon={<Search aria-hidden="true" size={20} />}
            title="条件から探す"
            description="必要な設備、エリア、料金を組み合わせて候補を絞り込めます。"
          />
          <Feature
            icon={<Compass aria-hidden="true" size={20} />}
            title="すぐ比較できる"
            description="一覧上で料金、設備、場所などの判断に必要な情報を確認できます。"
          />
          <Feature
            icon={<ShieldCheck aria-hidden="true" size={20} />}
            title="限定公開デモ"
            description="共通パスワードで公開範囲を限定し、不要な個人情報を収集しません。"
          />
        </section>

        <section className="mt-12 rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-9">
          <h2 className="text-xl font-bold text-ink-950">掲載情報について</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-ink-500">
            <p>
              掲載する施設情報はmicroCMSで管理し、料金や営業時間などは利用前に各施設の公式情報をご確認ください。
            </p>
            <p>
              現在は連携確認用のテストデータを掲載しています。
            </p>
          </div>
        </section>

        <Link
          href="/spaces"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white shadow-lg shadow-brand-600/15 hover:bg-brand-700"
        >
          施設を探す
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </main>
    </div>
  );
}

/**
 * サービスの特徴をアイコン付きカードで表示する。
 * @param {{ icon: React.ReactNode; title: string; description: string }} props 表示内容。
 * @returns {React.JSX.Element} 特徴カード。
 */
function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-6 shadow-card">
      <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-text">{icon}</span>
      <h2 className="mt-5 font-bold text-ink-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-500">{description}</p>
    </article>
  );
}
