import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "text";
  loading?: boolean;
};

const buttonVariants = {
  primary: "rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700",
  secondary: "flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold text-ink-700 shadow-sm hover:bg-surface-muted",
  text: "flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-brand-text",
};

/**
 * 操作の重要度に応じたボタンを表示する。
 * @param {ButtonProps} props ボタンの属性、種類、処理中状態。
 * @returns {React.JSX.Element} ボタン。
 */
export function Button({ variant = "primary", loading = false, disabled, className = "", type = "button", children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${buttonVariants[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

type InputProps = ComponentProps<"input">;

/**
 * 検索やテキスト入力に使用する入力欄を表示する。
 * @param {InputProps} props 入力欄のHTML属性。
 * @returns {React.JSX.Element} 入力欄。
 */
export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`h-13 w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink-950 shadow-card placeholder:text-ink-500 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-500 aria-invalid:border-red-600 ${className}`}
    />
  );
}

type SelectProps = ComponentProps<"select">;

/**
 * 単一選択に使用する選択欄を表示する。
 * @param {SelectProps} props 選択欄のHTML属性と選択肢。
 * @returns {React.JSX.Element} 選択欄。
 */
export function Select({ className = "", ...props }: SelectProps) {
  return (
    <span className="relative inline-flex">
      <select
        {...props}
        className={`peer h-10 appearance-none rounded-lg border border-line bg-surface pl-3 pr-10 text-xs font-semibold text-ink-700 shadow-sm disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 forced-colors:appearance-auto ${className}`}
      />
      <ChevronDown
        aria-hidden="true"
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 peer-disabled:opacity-60 forced-colors:hidden"
      />
    </span>
  );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type">;

/**
 * 複数選択に使用するチェックボックスを表示する。
 * @param {CheckboxProps} props チェックボックスのHTML属性。
 * @returns {React.JSX.Element} チェックボックス。
 */
export function Checkbox({ className = "", ...props }: CheckboxProps) {
  return (
    <input
      {...props}
      type="checkbox"
      className={`size-4 rounded border-line accent-brand-600 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    />
  );
}
