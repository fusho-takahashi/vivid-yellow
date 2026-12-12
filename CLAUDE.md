# 個人ブログ開発仕様書

## プロジェクト概要

### 目的

日記と技術発信を行うための個人ブログサイトの構築

### 想定読者

- 自分
- 友人
- 同業者（エンジニア）

### 更新頻度

週 1 回程度

## 技術仕様

### フロントエンド

- **フレームワーク**: Astro
- **言語**: TypeScript
- **スタイリング**: デザインシステム [voltage](../desing-system-project)（`@fusho-takahashi/voltage`）＋ CSS
- **UI 部品**: Angular のスタンドアロンコンポーネント（`@analogjs/astro-angular` で Astro に埋め込む）

### CMS

- **microCMS**を使用
- 記事の投稿・編集・削除機能
- タグ管理機能

### デプロイメント

- **Cloudflare Workers**（静的アセット）でホスティング。設定は `wrangler.jsonc`
- Workers Builds で GitHub とつなぎ、`main` への push で本番にデプロイする（`npx wrangler deploy`）
- `main` 以外のブランチへの push では Worker Previews にプレビューを作る（`npx wrangler preview`）
- 独自ドメインを設定

### 環境変数

```
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

## 機能要件

### 必須機能

#### 1. 記事一覧ページ（トップページ）

- **パス**: `/`
- **表示項目**:
  - 記事タイトル
  - 投稿日付
  - タグ（複数可）
- **機能**:
  - 記事を投稿日順（新しい順）で表示
  - 各記事への詳細ページリンク
  - タグクリックでフィルタ機能

#### 2. 記事詳細ページ

- **パス**: `/posts/[slug]`
- **表示項目**:
  - 記事タイトル
  - 投稿日付
  - 記事本文（Markdown 対応）
  - タグ一覧
- **機能**:
  - タグクリックでタグページへ遷移
  - 一覧ページへの戻るリンク

#### 3. タグ機能

- **タグ一覧ページ**: `/tags`
  - 全タグの一覧表示
  - 各タグの記事数表示
- **タグ別記事一覧ページ**: `/tags/[tag]`
  - 特定タグが付いた記事のみ表示
  - 記事一覧と同じレイアウト

## デザイン要件

見た目は voltage の `vivid-yellow` テーマで作る。色・余白・文字サイズを CSS に直接書かず、voltage のトークン（`--vlt-*`）を使う。ライト／ダークの両方に対応している。

### UI の書き方

- UI の部品は `src/components/` に Angular のスタンドアロンコンポーネントとして書き、voltage のディレクティブ（`vltButton`、`vltCard` など）を使う。書き方は Skill（`.claude/skills/voltage`）に従う
- `.astro` はレイアウトとデータ取得だけの薄い層にする
- `client:*` を付けない部品はビルド時に静的な HTML になり、JS は送られない。ブラウザで動く必要がある部品（今はテーマ切替だけ）にだけ `client:load` を付ける
- **Astro から直接置く部品では `input.required` を使わない。** Astro 統合は最初の描画のあとで値を渡すため、`NG0950` で落ちる。任意入力にして、値がなければ何も描かない形にする
- 部品のスタイルは `styles` に書かず `src/styles/` のグローバル CSS に書く（部品を置いた数だけ `<style>` が出力されるため）
- 記事本文（microCMS のリッチエディタの HTML）の組版は `src/styles/prose.css`

### 検査

編集のたびに Claude Code のフックが `voltage check` を走らせ、規約違反を差し戻す。手動では次で確認できる。

```bash
npm run check:ui
```

`.astro` ファイルは検査されない。

### voltage の更新

voltage はローカルの `../desing-system-project/dist/voltage` を `npm pack` した tarball（`vendor/fusho-takahashi-voltage-*.tgz`）をコミットして入れている。Cloudflare のビルド環境には `../desing-system-project` がないため、フォルダを直接参照できない。tarball はコピーで入るので、シンボリックリンクのように Angular が 2 重に読み込まれることもない。voltage を直してビルドしたら次で取り込み、tarball・`package.json`・`package-lock.json` をあわせてコミットする。

```bash
npm run voltage:update
```

### デザインコンセプト

- ポップで明るい印象
- シンプルで見やすいレイアウト
- 親しみやすさを重視

### レスポンシブデザイン

- **ブレークポイント**:
  - モバイル: ~768px
  - タブレット: 768px~1024px
  - デスクトップ: 1024px~

## microCMS 設定

### コンテンツモデル

#### ブログ記事（posts）

```json
{
  "title": {
    "fieldId": "title",
    "displayName": "タイトル",
    "kind": "text",
    "required": true
  },
  "content": {
    "fieldId": "content",
    "displayName": "本文",
    "kind": "richEditor",
    "required": true
  },
  "tags": {
    "fieldId": "tags",
    "displayName": "タグ",
    "kind": "relation",
    "relationTarget": "tags",
    "isArray": true
  },
  "slug": {
    "fieldId": "slug",
    "displayName": "スラッグ",
    "kind": "text",
    "required": true
  }
}
```

#### タグ（tags）

```json
{
  "name": {
    "fieldId": "name",
    "displayName": "タグ名",
    "kind": "text",
    "required": true
  },
  "slug": {
    "fieldId": "slug",
    "displayName": "スラッグ",
    "kind": "text",
    "required": true
  }
}
```

## ページ構成

```
/
├── index.astro           # 記事一覧（トップページ）
├── posts/
│   └── [slug].astro     # 記事詳細ページ
└── tags/
    ├── index.astro      # タグ一覧ページ
    └── [tag].astro      # タグ別記事一覧ページ
```

## 必要なライブラリ・パッケージ

```json
{
  "dependencies": {
    "astro": "^latest",
    "@astrojs/typescript": "^latest",
    "microcms-js-sdk": "^latest"
  }
}
```

## 実装時の注意事項

1. **SEO 対応**

   - 各ページに適切な meta 情報を設定
   - 構造化データの実装を検討

2. **パフォーマンス**

   - 画像の最適化
   - 静的生成の活用

3. **アクセシビリティ**

   - セマンティックな HTML
   - 適切な alt 属性の設定

4. **エラーハンドリング**
   - microCMS API エラー時の対応
   - 404 ページの実装

## 開発・デプロイフロー

1. ローカル開発環境でのテスト
2. microCMS 設定とコンテンツ作成
3. Cloudflare Workers でのデプロイ
4. 独自ドメインの設定

## 今後の拡張予定（オプション）

- RSS フィード
- 記事検索機能
- コメント機能（将来的に）
