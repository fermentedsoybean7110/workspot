# Workspot

コワーキングスペースやリモートワーク可能な施設を探すためのワークスペース検索サービスです。

## 開発

```bash
npm install
npm run dev
```

アプリは `http://localhost:3000` で確認できます。

## Storybook

```bash
npm run storybook
```

Storybookは `http://localhost:6006` で確認できます。Phase 2のデザイントークン、
基礎部品の状態、施設カード、施設一覧画面、施設詳細画面を収録しています。

現在はデザイン確認用のモックです。認証やCMS連携は未実装で、お気に入りは保存されません。
公開デプロイには使用しないでください。

## 検証

```bash
npm run lint
npm run typecheck
npm run build
npm run build-storybook
```
