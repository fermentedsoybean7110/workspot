# microCMS API定義

## 目的と対象

この資料は、Phase 3のアプリがmicroCMSから受け取るデータの形式と利用方法を記録する。
必須・任意は**アプリの検証上の要件**であり、microCMS管理画面の必須設定そのものを表すものではない。
フィールドIDや管理画面の設定を変更するときは、アプリの実装と合わせて確認する。

| API ID | 内容 | アプリでの利用 |
|---|---|---|
| `facilities` | 施設情報 | 施設一覧・詳細、検索 |
| `areas` | エリア | 検索条件、施設からの参照 |
| `amenities` | 設備 | 検索条件、施設からの参照 |
| `categories` | 施設カテゴリ | 施設からの参照 |

`facilities`・`areas`・`amenities`は一覧形式のAPIとして取得する。
`categories`は施設の参照先として利用し、現状はアプリからカテゴリ一覧を直接取得しない。

## 取得方法と共通ルール

- サーバー側から `GET https://{サービスID}.microcms.io/api/v1/{API ID}` で取得し、APIキーを `X-MICROCMS-API-KEY` ヘッダーに設定する。APIキーをブラウザーに公開しない。
- 一覧取得では `limit=100`、`depth=2` を指定する。施設には `filters=isPublished[equals]true` も指定する。
- 施設は、microCMS上で公開され、かつ `isPublished` が `true` のものを対象とする。
- 各一覧は最大100件。`totalCount` が100件を超える場合、または取得した `contents` の件数と `totalCount` が一致しない場合はエラーにする。
- 施設の `slug` が重複している場合、または取得された施設に `isPublished: false` が含まれる場合もエラーにする。
- 取得結果は1時間経過後のアクセスで再検証し、更新はその後のアクセスから反映される。再検証に失敗した場合、古いデータが残ることがある。
- 未取得の任意フィールドは省略できる。特に記載がない限り、`null` は省略とは扱わず検証エラーになる。
- アプリが未使用のフィールドをmicroCMSから返しても利用しない。検索・絞り込みは取得後、ブラウザー内で行う。

## 施設：`facilities`

型はアプリが受け取る**JSON上の形式**を示す。管理画面の表示名やフィールド種別を保証するものではない。

| フィールドID | JSONの型 | アプリで必須 | 用途・制約 |
|---|---|---|---|
| `id` | 文字列 | はい | 空でないコンテンツID。お気に入りの識別にも使用 |
| `slug` | 文字列 | はい | 詳細URL `/spaces/[slug]` に使用。英数字、`_`、`-` のみ。施設間で重複不可 |
| `name` | 文字列 | はい | 空でない施設名 |
| `summary` | 文字列 | はい | 空でない概要。一覧表示・キーワード検索に使用 |
| `description` | 文字列 | はい | 空でない施設説明のHTML。表示前にサニタイズする |
| `mainImage` | オブジェクト | はい | 代表画像。`url` は下記の画像URLルールに従う |
| `gallery` | オブジェクトの配列 | いいえ | 施設詳細の画像。各要素の `url` は画像URLルールに従う。省略・空配列なら画像なし |
| `area` | オブジェクト | はい | エリア参照。展開後の `name` は空でない文字列 |
| `category` | オブジェクト | はい | カテゴリ参照。展開後の `name` は空でない文字列 |
| `amenities` | オブジェクトの配列 | いいえ | 設備参照。各要素の `name` は空でない文字列。省略時は空配列 |
| `priceType` | 文字列の配列 | はい | `無料`、`時間制`、`日額`、`月額` のいずれか**1件** |
| `priceMin` | 数値 | いいえ | 0以上の最低料金。絞り込み・料金順の比較に使用 |
| `priceMax` | 数値 | いいえ | 0以上の最高料金。料金表示に使用 |
| `priceNote` | 文字列 | いいえ | 料金の補足。表示時に括弧付きで付加 |
| `address` | 文字列 | はい | 空でない住所 |
| `access` | 文字列 | いいえ | アクセス。省略または空文字なら「情報なし」 |
| `businessHours` | 文字列 | いいえ | 表示用の営業時間。省略または空文字なら「情報なし」 |
| `websiteUrl` | 文字列 | いいえ | 公式サイトURL。`http` または `https` のURL |
| `featured` | 真偽値 | いいえ | `true` のとき一覧カードに「おすすめ」を表示 |
| `isPublished` | 真偽値 | はい | アプリへの掲載可否。`true` の施設のみ取得対象 |
| `updatedSourceAt` | 文字列 | いいえ | 情報確認日。タイムゾーン付きISO 8601日時。省略時は「未確認」 |

画像URLは、`https` かつホスト名が `images.microcms-assets.io` のもののみ受け付ける。
`mainImage` と `gallery` の要素には、少なくとも `{ "url": "..." }` が必要。
`area`・`category`・`amenities` の参照先は `depth=2` で展開され、それぞれの `name` を使用する。

### 料金の扱い

- `priceType` が `無料` の場合は、画面に「無料」と表示し、比較用の料金を0円にする。
- それ以外で `priceMin` がない場合は、料金を無料とみなさず「料金はお問い合わせください」と表示する。上限による絞り込みでは対象外になり、料金順では価格が分かる施設の後に並ぶ。
- `priceMin` がある場合、例えば日額・最低1,200円・最高2,000円・補足「税込」なら「日額 1,200円〜2,000円（税込）」と表示する。最高料金がなければ「日額 1,200円〜」と表示する。
- 上限絞り込み・料金順は選択した料金種別内の `priceMin` を比較する。時間制の利用時間は施設ごとに異なる場合があるため、`priceNote` などで補足する。
- 現在の検証は `priceMin` と `priceMax` の大小関係や整数であることを確認しない。登録時には内容を確認する。

### 施設レスポンス例

以下は形式を示す架空の例であり、画像URLも実在する画像を示すものではない。

```json
{
  "contents": [
    {
      "id": "sample-id",
      "slug": "sample-workspace",
      "name": "サンプル施設",
      "summary": "駅近の作業スペース",
      "description": "<p>施設の説明</p>",
      "mainImage": { "url": "https://images.microcms-assets.io/assets/example/main.jpg" },
      "gallery": [{ "url": "https://images.microcms-assets.io/assets/example/inside.jpg" }],
      "area": { "name": "渋谷区" },
      "category": { "name": "コワーキングスペース" },
      "amenities": [{ "name": "Wi-Fi" }],
      "priceType": ["時間制"],
      "priceMin": 1000,
      "priceMax": 2000,
      "priceNote": "1時間あたり",
      "address": "東京都渋谷区",
      "access": "駅から徒歩5分",
      "businessHours": "9:00〜18:00",
      "websiteUrl": "https://example.com/",
      "featured": false,
      "isPublished": true,
      "updatedSourceAt": "2026-01-01T00:00:00Z"
    }
  ],
  "totalCount": 1
}
```

## エリア・設備：`areas` / `amenities`

両APIは同じ形式で検証する。`name` は検索条件に表示し、施設側の参照名と照合する。

| フィールドID | JSONの型 | アプリで必須 | 用途・制約 |
|---|---|---|---|
| `name` | 文字列 | はい | 空でないエリア名または設備名 |
| `sortOrder` | 数値 | いいえ | 昇順に表示。省略された項目は通常、設定済みの項目の後に表示 |

例：`{ "contents": [{ "name": "渋谷区", "sortOrder": 1 }], "totalCount": 1 }`

## カテゴリ：`categories`

施設の `category` から参照し、展開後の `name`（空でない文字列）を施設カード・詳細に表示する。
カテゴリ一覧は直接取得しないため、現状はカテゴリ側のその他のフィールドをアプリで使用しない。

## 運用上の注意

- レスポンスがスキーマに合わない場合、該当施設だけを除外せず取得処理をエラーにする。
- 施設画像のURLは共通パスワード認証を通さず直接参照できるため、非公開にすべき画像を登録しない。
- APIキーや環境変数の値はこの資料やGitに記載しない。

実装：[`cms-mapping.ts`](../src/lib/cms-mapping.ts)、[`microcms.ts`](../src/lib/microcms.ts)、[`facility-search.ts`](../src/lib/facility-search.ts)
