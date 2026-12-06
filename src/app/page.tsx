import { redirect } from "next/navigation";

/**
 * トップページから施設一覧へリダイレクトする。引数なし。
 * @returns {never} リダイレクトを発生させるため通常は戻らない。
 */
export default function HomePage() {
  redirect("/spaces");
}
