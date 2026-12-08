import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, userEvent, within } from "storybook/test";
import { mockFacilities } from "@/lib/facilities";
import { FacilityCard } from "./facility-card";

const meta = {
  title: "Workspot/Components/Facility Card",
  component: FacilityCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    /**
     * 施設カードのストーリーに表示幅と余白を付ける。
     * @param {Parameters<import("@storybook/react").Decorator<React.ComponentProps<typeof FacilityCard>>>[0]} Story 表示対象のストーリー。
     * @returns {React.JSX.Element} 余白付きのストーリー。
     */
    (Story) => (
      <div className="w-[360px] max-w-full p-4">
        <Story />
      </div>
    ),
  ],
  args: {
    facility: mockFacilities[0],
  },
} satisfies Meta<typeof FacilityCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Featured: Story = {};

export const Standard: Story = {
  args: {
    facility: mockFacilities[1],
  },
};

export const FavoriteSelected: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const saved = canvas.queryByRole("button", { name: /お気に入りから削除/ });
    if (saved) await userEvent.click(saved);
    await userEvent.click(canvas.getByRole("button", { name: /お気に入りに追加/ }));
    await expect(canvas.getByRole("button", { name: /お気に入りから削除/ })).toHaveAttribute("aria-pressed", "true");
  },
};
