import assert from "node:assert/strict";
import test from "node:test";
import { resolveTheme } from "../src/lib/theme.ts";

test("未選択時は端末設定に従い、選択後は保存した設定を優先する", () => {
  assert.equal(resolveTheme(null, false), "system-light");
  assert.equal(resolveTheme(null, true), "system-dark");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
});

test("不正な保存設定は黙って適用しない", () => {
  assert.throws(() => resolveTheme("invalid", false), /不正/);
});
