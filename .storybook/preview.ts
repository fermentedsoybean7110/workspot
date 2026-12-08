import type { Preview } from "@storybook/nextjs";
import { createElement } from "react";
import { ThemeProvider } from "../src/components/workspot/theme-provider";
import "../src/app/globals.css";

const preview: Preview = {
  decorators: [
    /**
     * Storybookの画面にもテーマ設定を適用する。
     * @param {Parameters<import("@storybook/react").Decorator>[0]} Story 表示するストーリー。
     * @returns {React.ReactElement} テーマ設定を適用したストーリー。
     */
    (Story) => createElement(ThemeProvider, null, createElement(Story)),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
    },
  },
};

export default preview;
