import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, userEvent, within } from "storybook/test";
import { mockFacilities } from "@/lib/facilities";
import { FacilityDetail } from "./facility-detail";

const meta = {
  title: "Workspot/Screens/Facility Detail",
  component: FacilityDetail,
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: {
        desktop: { name: "Desktop", styles: { width: "1440px", height: "1200px" } },
        tablet: { name: "Tablet", styles: { width: "768px", height: "1024px" } },
        mobile: { name: "Mobile", styles: { width: "390px", height: "844px" } },
      },
    },
  },
  args: {
    facility: mockFacilities[0],
    relatedFacilities: mockFacilities.slice(1),
  },
} satisfies Meta<typeof FacilityDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: {
    viewport: { value: "desktop", isRotated: false },
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile", isRotated: false },
  },
};

export const Tablet: Story = {
  globals: {
    viewport: { value: "tablet", isRotated: false },
  },
};

export const Gallery: Story = {
  args: {
    facility: {
      ...mockFacilities[0],
      galleryImageUrls: [
        "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
        "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const gallery = within(canvasElement).getByRole("region", { name: "施設画像" });
    await expect(within(gallery).getAllByRole("img")).toHaveLength(2);
  },
};

export const FavoriteSelected: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const saved = canvas.queryByRole("button", { name: "お気に入りに保存済み" });
    if (saved) await userEvent.click(saved);
    await userEvent.click(canvas.getByRole("button", { name: "お気に入りに保存" }));
    await expect(canvas.getByRole("button", { name: "お気に入りに保存済み" })).toHaveAttribute("aria-pressed", "true");
  },
};
