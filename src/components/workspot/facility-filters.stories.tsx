import type { Meta, StoryObj } from "@storybook/nextjs";
import { fn } from "storybook/test";
import { amenities, areas } from "@/lib/facilities";
import { FacilityFilters } from "./facility-filters";

const meta = {
  title: "Workspot/Components/Facility Filters",
  component: FacilityFilters,
  parameters: {
    layout: "centered",
  },
  decorators: [
    /**
     * 検索条件パネルの表示幅と余白を設定する。
     * @param {Parameters<import("@storybook/react").Decorator<React.ComponentProps<typeof FacilityFilters>>>[0]} Story 表示対象のストーリー。
     * @returns {React.JSX.Element} 余白付きのストーリー。
     */
    (Story) => (
      <div className="w-[320px] max-w-full p-4">
        <Story />
      </div>
    ),
  ],
  args: {
    areas,
    amenities,
    selectedAreas: [],
    selectedAmenities: [],
    priceType: null,
    maxPrice: null,
    onAreasChange: fn(),
    onAmenitiesChange: fn(),
    onPriceTypeChange: fn(),
    onMaxPriceChange: fn(),
    onReset: fn(),
  },
} satisfies Meta<typeof FacilityFilters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    selectedAreas: ["渋谷区"],
    selectedAmenities: ["Wi-Fi", "電源"],
    priceType: "時間制",
    maxPrice: 1500,
  },
};
