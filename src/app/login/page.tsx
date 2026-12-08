import { Button, Input } from "@/components/ui/controls";
import { safeReturnPath } from "@/lib/auth/paths";

type LoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

/**
 * 共通パスワードのログイン画面を表示する。
 * @param {LoginPageProps} props 遷移先とログインエラー。
 * @returns {Promise<React.JSX.Element>} ログイン画面。
 */
export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next, error } = await searchParams;
  const invalidPassword = error === "invalid";

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-5 py-12">
      <section className="w-full max-w-md rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-9">
        <p className="text-sm font-bold text-brand-text">Workspot</p>
        <h1 className="mt-4 text-2xl font-bold text-ink-950">限定公開デモ</h1>
        <p className="mt-3 text-sm leading-6 text-ink-500">
          条件に合う作業場所を探せます。共有されたパスワードを入力してください。
        </p>
        <form action="/api/auth/login" method="post" className="mt-7 space-y-4">
          <input type="hidden" name="next" value={safeReturnPath(next)} />
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-ink-700">
              パスワード
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={1024}
              aria-invalid={invalidPassword}
              aria-describedby={invalidPassword ? "login-error" : undefined}
            />
            {invalidPassword ? (
              <p id="login-error" role="alert" className="mt-2 text-sm text-danger">
                パスワードが正しくありません。
              </p>
            ) : null}
          </div>
          <Button type="submit" className="w-full">ログイン</Button>
        </form>
        <p className="mt-5 text-xs leading-5 text-ink-500">
          公開環境では、短時間に繰り返しログインすると一時的にアクセスが制限される場合があります。
        </p>
      </section>
    </main>
  );
}
