import type { Meta, StoryObj } from "@storybook/nextjs";
import { expect, within } from "storybook/test";
import { Input } from "./controls";

const meta = {
  title: "Workspot/Components/Input",
  component: Input,
  parameters: { layout: "centered" },
  args: { "aria-label": "キーワード", placeholder: "施設名を入力" },
  decorators: [
    /**
     * 入力欄のストーリーに幅を設定する。
     * @param {Parameters<import("@storybook/react").Decorator<React.ComponentProps<typeof Input>>>[0]} Story 表示対象のストーリー。
     * @returns {React.JSX.Element} 幅を設定したストーリー。
     */
    (Story) => <div className="w-80 max-w-full"><Story /></div>,
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "渋谷" } };
export const Password: Story = { args: { type: "password", "aria-label": "パスワード", placeholder: "パスワードを入力" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "変更できません" } };
export const Focused: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    input.focus();
    await expect(input).toHaveFocus();
  },
};
export const Error: Story = {
  args: { "aria-invalid": true, "aria-describedby": "keyword-error" },
  render: (args) => (
    <div>
      <Input {...args} />
      <p id="keyword-error" className="mt-2 text-sm text-red-700">検索キーワードを確認してください。</p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("検索キーワードを確認してください。");
  },
};
