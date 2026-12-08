import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, fireEvent, userEvent, waitFor, within } from "storybook/test";
import { amenities, areas, mockFacilities } from "@/lib/facilities";
import { THEME_KEY } from "@/lib/theme";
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
  args: {
    facilities: mockFacilities,
    areas,
    amenities,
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const filters = canvas.getByRole("button", { name: "条件" });
    const sort = canvas.getByRole("combobox", { name: "並び替え" });
    await expect(Math.abs(filters.getBoundingClientRect().top - sort.getBoundingClientRect().top)).toBeLessThan(1);
  },
};

export const Tablet: Story = {
  globals: {
    viewport: { value: "tablet", isRotated: false },
  },
};

export const ThemeSwitching: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const original = localStorage.getItem(THEME_KEY);
    try {
      const button = await canvas.findByRole("button", { name: /モードに切り替える/ });
      await waitFor(() => expect(button).toBeEnabled());
      const next = button.getAttribute("aria-label") === "ダークモードに切り替える" ? "dark" : "light";
      await userEvent.click(button);
      await waitFor(() => expect(document.documentElement).toHaveAttribute("data-theme", next));
      await expect(localStorage.getItem(THEME_KEY)).toBe(next);
      await userEvent.click(button);
      await expect(localStorage.getItem(THEME_KEY)).toBe(next === "dark" ? "light" : "dark");
    } finally {
      if (original === null) localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, original);
      window.dispatchEvent(new Event("workspot:theme-changed"));
    }
  },
};

export const MobileNavigation: Story = {
  globals: {
    viewport: { value: "mobile", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const open = canvas.getByRole("button", { name: "メニューを開く" });
    await expect(open).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(open);
    const close = canvas.getByRole("button", { name: "メニューを閉じる" });
    const nav = canvas.getByRole("navigation", { name: "モバイルナビゲーション" });
    await expect(close).toHaveAttribute("aria-expanded", "true");
    await expect(within(nav).getByRole("link", { name: "施設を探す" })).toHaveAttribute("href", "/spaces");
    const about = within(nav).getByRole("link", { name: "Workspotについて" });
    await expect(about).toHaveAttribute("href", "/about");
    await about.focus();
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("navigation", { name: "モバイルナビゲーション" })).not.toBeInTheDocument();
    await expect(open).toHaveFocus();
    await userEvent.click(open);
    await userEvent.click(canvas.getByRole("button", { name: "メニューを閉じる" }));
    await expect(open).toHaveAttribute("aria-expanded", "false");
  },
};

export const MobileDialogKeyboard: Story = {
  globals: {
    viewport: { value: "mobile", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "条件" });
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: "施設の検索条件" });
    const close = within(dialog).getByRole("button", { name: "検索条件を閉じる" });
    const results = within(dialog).getByRole("button", { name: /件の施設を見る/ });
    await expect(close).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(results).toHaveFocus();
    await userEvent.tab();
    await expect(close).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
    await userEvent.click(close);
    await waitFor(() => expect(trigger).toHaveFocus());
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

export const PriceTypeFiltering: Story = {
  globals: {
    viewport: { value: "desktop", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sort = canvas.getByRole("combobox", { name: "並び替え" });
    const mobileFilterButton = canvas.queryByRole("button", { name: "条件" });
    await expect(within(sort).getByRole("option", { name: "料金が安い順" })).toBeDisabled();
    if (mobileFilterButton) await userEvent.click(mobileFilterButton);
    await userEvent.click(canvas.getByRole("radio", { name: "時間制" }));
    if (mobileFilterButton) await userEvent.click(canvas.getByRole("button", { name: /件の施設を見る/ }));
    await userEvent.selectOptions(sort, "price");
    await expect(canvas.getAllByRole("article")[0]).toHaveTextContent("SHINJUKU FOCUS BASE");
    if (mobileFilterButton) await userEvent.click(mobileFilterButton);
    await userEvent.click(canvas.getByRole("radio", { name: "1,000円以下" }));
    if (mobileFilterButton) await userEvent.click(canvas.getByRole("button", { name: /件の施設を見る/ }));
    await expect(canvas.getAllByRole("article")).toHaveLength(1);
    if (mobileFilterButton) await userEvent.click(mobileFilterButton);
    await userEvent.click(canvas.getByRole("radio", { name: "日額" }));
    if (mobileFilterButton) await userEvent.click(canvas.getByRole("button", { name: /件の施設を見る/ }));
    await expect(canvas.getByRole("heading", { name: "KANDA BLUE LOUNGE" })).toBeVisible();
    if (mobileFilterButton) await userEvent.click(mobileFilterButton);
    await userEvent.click(within(canvas.getByRole("group", { name: "料金種別" })).getByRole("radio", { name: "指定なし" }));
    if (mobileFilterButton) await userEvent.click(canvas.getByRole("button", { name: /件の施設を見る/ }));
    await expect(sort).toHaveValue("recommended");
    await expect(within(sort).getByRole("option", { name: "料金が安い順" })).toBeDisabled();
  },
};
