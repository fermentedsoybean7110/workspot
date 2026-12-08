import type { Meta, StoryObj } from "@storybook/nextjs";

/**
 * 色とタイポグラフィのトークンをStorybookに表示する。引数なし。
 * @returns {React.JSX.Element} デザイントークン一覧。
 */
function DesignTokens() {
  const colors = [
    ["Brand 600", "bg-brand-600", "#2563eb"],
    ["Brand 100", "bg-brand-100", "#dbeafe"],
    ["Ink 950", "bg-ink-950", "#172033"],
    ["Ink 500", "bg-ink-500", "#667085"],
    ["Canvas", "bg-canvas", "#f8fafc"],
  ];

  return (
    <div className="min-h-screen bg-canvas p-8 text-ink-950 sm:p-12">
      <p className="text-xs font-bold tracking-[0.16em] text-brand-text">WORKSPOT DESIGN SYSTEM</p>
      <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em]">Design tokens</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-500">
        クリーンなSaaSの可読性を基準に、Blueを検索・選択・主要操作へ使う。
      </p>

      <section className="mt-10">
        <h2 className="text-base font-bold">Color</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {colors.map(([name, className, hex]) => (
            <div key={name} className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
              <div className={`h-24 ${className}`} />
              <div className="p-3">
                <p className="text-sm font-bold">{name}</p>
                <p className="mt-1 text-xs text-ink-500">{hex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-base font-bold">Type</h2>
        <div className="mt-4 space-y-5 rounded-2xl border border-line bg-surface p-6 shadow-card">
          <h3 className="text-3xl font-bold tracking-[-0.04em]">作業場所を、もっと見つけやすく。</h3>
          <p className="text-base leading-7 text-ink-500">
            東京都内のコワーキングスペース、カフェ、公共施設を設備と料金から比較できます。
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-text">Tokyo workspaces</p>
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Workspot/Foundation/Design Tokens",
  component: DesignTokens,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DesignTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
