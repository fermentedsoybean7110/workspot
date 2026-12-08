# Workspot

コワーキングスペースやリモートワーク可能な施設を探すためのワークスペース検索サービスです。

[システムアーキテクチャ](docs/system-architecture.md)

## 技術スタック

| 分野 | 技術 | 用途 |
|---|---|---|
| アプリケーション | Next.js（App Router）、React、TypeScript | 画面、ルーティング、サーバー処理 |
| UI | Tailwind CSS、Lucide React | スタイリング、アイコン |
| コンテンツ管理 | microCMS | 施設・エリア・設備などの管理とAPI配信 |
| 認証 | jose、Vercel WAF | セッションの署名・検証、ログイン試行制限 |
| データ検証 | Zod、sanitize-html | CMSデータの検証、HTMLの無害化 |
| ホスティング | Vercel | アプリケーションのデプロイと配信 |
| UI開発 | Storybook | UIコンポーネントの表示・状態確認 |
| 品質確認 | Node.jsのテストランナー、ESLint、TypeScript | ユニットテスト、静的解析、型チェック |

## フォルダ構成

```text
.
├── .storybook/             Storybookの設定
├── docs/                   システム構成、CMS API、UI/UX設計の資料
├── src/
│   ├── app/                App Routerのページ、レイアウト、API、全体のスタイル
│   │   ├── about/          サービス紹介ページ
│   │   ├── api/auth/       ログイン認証API
│   │   ├── login/          ログインページ
│   │   └── spaces/         施設一覧・施設詳細ページ
│   ├── components/
│   │   ├── ui/             ボタン、入力欄などの共通UI部品
│   │   └── workspot/       施設カード、検索条件、画面などのUI部品
│   ├── lib/
│   │   ├── auth/           認証・セッション関連の処理
│   │   └── ...             CMS取得・変換、検索、お気に入り、テーマなどの処理
│   └── proxy.ts            未認証リクエストの制御
└── tests/                  認証、CMS変換、検索、ブラウザー保存などのユニットテスト
```

Storybookのストーリーは、対象のUIコンポーネントと同じフォルダに配置しています。
ルートには依存関係やスクリプトを定義する `package.json`、Next.js・TypeScript・ESLintなどの設定ファイルがあります。

## 開発

```bash
npm install
npm run dev
```

microCMSで作成したサービスIDと読み取り用APIキーを、プロジェクトルートの`.env.local`に設定します。
このファイルやAPIキーをGitに追加しないでください。

```env
MICROCMS_SERVICE_DOMAIN=サービスID
MICROCMS_API_KEY=読み取り用APIキー
```

`facilities`、`areas`、`amenities`、`categories`のAPIが必要です。
各APIのフィールドと取得ルールは[microCMS API定義](docs/microcms-api.md)を参照してください。
公開中かつ`isPublished`が有効な施設のみ表示し、データは最大100件まで取得します。
100件を超える場合は黙って切り捨てずエラーにします。取得結果は1時間経過後のアクセスで再検証し、
更新の反映はその後のアクセスからとなります。再検証に失敗した場合、古いデータが残ることがあります。
施設詳細には代表画像に加え、登録された施設画像を表示します。
お気に入りは施設IDをブラウザー内に保存し、一覧と詳細で共有します。端末間の同期はなく、
同じブラウザーを使う人には共有されます。ログイン期限後も残り、サイトデータの削除で消えます。
テーマは初回は端末のライト・ダーク設定に従い、ヘッダーで選択するとブラウザー内に保存されます。
同じブラウザーの画面間で共有され、サイトデータを削除すると端末の設定に戻ります。
保存データの読み書きに失敗した場合は画面にエラーを表示します。
料金の絞り込みと並び替えは選択した料金種別内の最低額で比較します。
時間制の場合、利用時間の長さは施設ごとに異なることがあります。

共通パスワードとセッション署名用のシークレットも`.env.local`に設定します。
パスワードは16文字以上の推測されにくい値、シークレットは32バイト以上のランダムな値を使用してください。
シークレットはローカル端末で`openssl rand -base64 32`を実行して生成できます。
値はGitやチャットに共有しないでください。

```env
AUTH_PASSWORD=共通パスワード
AUTH_SESSION_SECRET=セッション署名用シークレット
```

アプリは `http://localhost:3000` で確認できます。ログインセッションの有効期間は8時間です。
パスワードまたはシークレットを変更すると、既存のセッションは無効になります。

### 環境変数

| 変数 | 用途 | 設定先 |
|---|---|---|
| `MICROCMS_SERVICE_DOMAIN` | microCMSのサービスID | ローカル、Production、必要に応じてPreview |
| `MICROCMS_API_KEY` | microCMSの読み取り用APIキー | ローカル、Production、必要に応じてPreview |
| `AUTH_PASSWORD` | ログイン用の共通パスワード | ローカル、Production、必要に応じてPreview |
| `AUTH_SESSION_SECRET` | セッション署名用のシークレット | ローカル、Production、必要に応じてPreview |
| `AUTH_RATE_LIMIT_CONFIRMED` | WAFの試行制限を確認した後に `true` を設定 | Production、ログインを有効にするPreview |

ローカルは `.env.local`、Vercelはプロジェクトの **Settings → Environment Variables** で設定します。
VercelではProductionとPreviewの設定対象をそれぞれ確認し、用途に応じて別の認証情報を使用してください。
Previewでも認証APIは本番モードで動作するため、ログインを有効にする前にWAFの試行制限を設定・検証する必要があります。
環境変数の値はGitやチャットに共有しないでください。

## デプロイ

1. `develop` の変更をPreviewで確認します。Preview URLにはVercel Authenticationによるログインが必要です。
2. 公開する内容を確認し、`develop` をProduction Branchの `main` にマージします。
3. Vercelの **Deployments** で本番デプロイの成功を確認し、本番サイトのログインと施設表示を確認します。

Git連携によるデプロイでは、`main` がProduction、`develop` がPreviewの対象です。
初回はVercel CLIから本番デプロイを行いました。CLIからのデプロイはGitブランチの内容と異なる場合があります。
Vercelの環境変数を変更した場合は、対象環境の新しいデプロイまたは **Deployments → Redeploy** で反映します。
WAFの設定・検証手順は[公開前のログイン試行制限](#公開前のログイン試行制限)を参照してください。

## 画像登録の目安

施設画像は、アップロード前に長辺を1,600px程度に縮小し、JPEGやWebPで圧縮します。
1枚あたり0.3 MB程度を目安に、詳細画面での画質を確認しながら調整してください。元画像は別に保管します。
画像はmicroCMSからブラウザーへ直接配信されるため、非公開にすべき画像は登録しないでください。
施設情報の更新にはキャッシュの再検証が必要なため、差し替え後すぐには反映されない場合があります。

## 公開前のログイン試行制限

ローカル環境には試行制限がないため、開発サーバーをインターネットに公開しないでください。
公開環境では、Vercel FirewallのWAF Rate Limitingを
`/api/auth/login`へのPOSTリクエストに適用します。ログインの成功・失敗を問わずカウントし、
IPごとに10分間で5回を超えた場合は429を返すルールを設定・検証してください。
パスの表記揺れやプレビューURLを含めて回避できないことも確認します。
Vercelのカウンターは地域ごとなので、全地域での厳密な共通上限ではありません。

本番環境では`AUTH_RATE_LIMIT_CONFIRMED=true`が設定されるまでログインできません。
この環境変数はWAFが有効であることを自動検証するものではないため、
ルールの適用と動作確認の完了後にのみ設定してください。Hobbyの利用上限と上限到達時の
挙動も公開前に確認し、制限が機能しない場合は公開を停止してください。
詳細は[Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)を参照してください。

## Storybook

```bash
npm run storybook
```

Storybookは `http://localhost:6006` で確認できます。Phase 2のデザイントークン、
基礎部品の状態、施設カード、施設一覧画面、施設詳細画面を収録しています。

Storybookはデザイン確認用のモックデータを使用します。お気に入りとテーマはStorybookのブラウザー保存領域に保存されます。
WAFの試行制限設定と公開前のセキュリティ確認が完了するまでは公開デプロイしないでください。
microCMSの画像URLは認証なしで直接参照できるため、非公開にすべき画像は登録しないでください。

## 検証

`npm test`にはNode.js 22.15以降が必要です。

```bash
npm run lint
npm test
npm run typecheck
npm run build
npm run build-storybook
```
