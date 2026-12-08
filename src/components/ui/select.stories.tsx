import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, userEvent, within } from "storybook/test";
import { Select } from "./controls";

const meta = {
  title: "Workspot/Components/Select",
  component: Select,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "並び替え",
    children: (
      <>
        <option value="recommended">おすすめ順</option>
        <option value="price">料金が安い順</option>
      </>
    ),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: "price" } };
export const Disabled: Story = { args: { disabled: true } };
export const Focused: Story = {
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    select.focus();
    await expect(select).toHaveFocus();
  },
};
export const ChangeSelection: Story = {
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    await userEvent.selectOptions(select, "price");
    await expect(select).toHaveValue("price");
  },
};
