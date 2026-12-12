# VIVID YELLOW

Astro + TypeScript + microCMSを使用した個人ブログサイトです。日記と技術発信を目的とした、黄色をベースにしたポップで明るいデザインのブログです。

## 🎨 デザインコンセプト

- **カラースキーム**: 黄色系（#FFD700, #FFF44F）をメインカラーとした明るい印象
- **レスポンシブデザイン**: モバイル、タブレット、デスクトップに対応
- **シンプル**: 見やすく親しみやすいレイアウト

## 🚀 技術スタック

- **フロントエンド**: Astro + TypeScript
- **CMS**: microCMS
- **スタイリング**: CSS（レスポンシブ対応）
- **デプロイ**: Cloudflare Workers（Workers Builds）

## 📁 プロジェクト構成

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── lib/
│   │   └── microcms.ts        # microCMS API クライアント
│   ├── pages/
│   │   ├── index.astro        # 記事一覧（トップページ）
│   │   ├── posts/
│   │   │   └── [slug].astro   # 記事詳細ページ
│   │   └── tags/
│   │       ├── index.astro    # タグ一覧ページ
│   │       └── [tag].astro    # タグ別記事一覧ページ
│   └── types/
│       └── blog.ts            # TypeScript型定義
├── .env.example               # 環境変数のサンプル
├── astro.config.mjs
└── package.json
```

## 🔧 セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.example`を`.env`にコピーし、microCMSの設定を記入してください。

```bash
cp .env.example .env
```

`.env`ファイルを編集：

```env
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

### 3. microCMSの設定

microCMSで以下のAPIを作成してください：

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

## 🧞 コマンド

| コマンド | 動作 |
| :--- | :--- |
| `npm install` | 依存関係をインストール |
| `npm run dev` | 開発サーバーを起動（`localhost:4321`） |
| `npm run build` | 本番用ビルドを実行（`./dist/`に出力） |
| `npm run preview` | ビルド結果をローカルでプレビュー |
| `npm run astro ...` | Astro CLIコマンドを実行 |

## 🌐 デプロイ

### Cloudflare Workersでのデプロイ

静的アセットを配信する Worker としてデプロイします。Worker の設定は `wrangler.jsonc` にあります。

#### 1. GitHubリポジトリの準備
このプロジェクトは既にGitHubにプッシュされています：
```
https://github.com/fusho-takahashi/vivid-yellow.git
```

#### 2. Workers Buildsでの設定
1. Cloudflare ダッシュボードの「Workers & Pages」で `vivid-yellow` を開く
2. 「Settings」→「Builds」で GitHub の `vivid-yellow` リポジトリを接続
3. 以下の設定を入力：
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
   - **Preview command**: `npx wrangler preview`
   - **Root directory**: `/`

#### 3. 環境変数の設定
本番（Production）と Previews Base の両方に、ビルド用の変数として以下を設定：
- `MICROCMS_SERVICE_DOMAIN`: あなたのmicroCMSサービスドメイン（平文）
- `MICROCMS_API_KEY`: あなたのmicroCMS APIキー（シークレット）

#### 4. デプロイ
- `main` ブランチへのプッシュで本番（https://vivid-yellow.fusho.workers.dev ）に自動デプロイされます
- それ以外のブランチへのプッシュでは、本番に影響しないプレビュー（`https://<ブランチ名>-vivid-yellow.fusho.workers.dev`）が作られます

#### 5. カスタムドメイン（オプション）
Worker の「Settings」→「Domains & Routes」で独自ドメインを設定可能です。

## 📝 機能

- ✅ 記事一覧表示（投稿日順）
- ✅ 記事詳細表示（Markdown対応）
- ✅ タグ機能（タグ一覧・タグ別記事一覧）
- ✅ レスポンシブデザイン
- ✅ SEO対応（meta情報設定）

## 🎯 今後の拡張予定

- RSS フィード
- 記事検索機能
- ダークモード対応
- コメント機能

## 📄 ライセンス

MIT
