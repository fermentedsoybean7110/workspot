import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, fireEvent, within } from "storybook/test";
import { SpacesScreen } from "./spaces-screen";

const meta = {
  title: "Workspot/Screens/Facility List",
  component: SpacesScreen,
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: {
        desktop: { name: "Desktop", styles: { width: "1440px", height: "1100px" } },
        tablet: { name: "Tablet", styles: { width: "768px", height: "1024px" } },
        mobile: { name: "Mobile", styles: { width: "390px", height: "844px" } },
      },
    },
  },
} satisfies Meta<typeof SpacesScreen>;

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

export const EmptyResults: Story = {
  globals: {
    viewport: { value: "desktop", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await fireEvent.change(canvas.getByRole("searchbox", { name: "施設名、エリア、キーワードで検索" }), {
      target: { value: "no-such-workspot" },
    });
    await expect(await canvas.findByRole("heading", { name: "条件に合う施設が見つかりません" })).toBeVisible();
  },
};
