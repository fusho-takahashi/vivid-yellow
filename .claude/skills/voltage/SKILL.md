---
name: voltage
description: Angular アプリで @fusho-takahashi/voltage（vlt プレフィックスのデザインシステム）を使って画面・テンプレート・CSS を書く、または直すときに使う。部品の選び方、トークンの使い方、a11y の必須事項、書いたあとの検査手順を定める。
---

# voltage で UI を書く

voltage は素の CSS カスタムプロパティでできた Angular 用デザインシステム。部品のほとんどは**ネイティブ要素に付けるディレクティブ**で、色や余白はすべて**トークン**で指定する。

## 書く前に

[reference.md](reference.md) で使う部品とトークンを確認する。**入力名・値・トークン名を推測で書かない。** reference.md にないものは存在しない。

## 原則

破ると `voltage check` がエラーにする。

1. **部品はネイティブ要素に付ける。** `<button vltButton>`、`<input vltInput>`、`<article vltCard>`。要素として存在するのは `<vlt-icon>` と `<vlt-field>` の 2 つだけ。`<vlt-button>` や `<vlt-card>` は存在しない。
2. **色・余白・文字サイズ・角丸はトークンで書く。** `#333`、`12px`、`rgb()` を書かない。色は `--vlt-color-*`（用途を表すセマンティックトークン）だけを使い、`--vlt-blue-600` のようなプリミティブは使わない。
3. **部品の見た目は公開プロパティで変える。** `.vlt-button { background: … }` ではなく `--vlt-button-bg`。`::ng-deep`・`!important`・`--_` で始まる内部変数は使わない。voltage の CSS はすべて `@layer` の中にあるので、アプリの通常の CSS で必ず上書きできる。
4. **塗りの上の文字色を決めつけない。** `--vlt-color-{intent}-on-solid` を使う。ブランドテーマ vivid-yellow では primary の上の文字は白ではなく黒になる。
5. **間隔はレイアウト部品で揃える。** 子要素に margin を書かず、親に `vltStack`（縦）か `vltCluster`（横）を付けて `gap` で指定する。

## a11y の必須事項

- 入力欄は `<vlt-field label="…">` で包む。placeholder はラベルの代わりにならない。
- チェックボックスとラジオは `<label vltChoice>` で文言と一緒に包む。ラジオの組は `<fieldset>` と `<legend>` でまとめる。
- アイコンだけのボタンには `iconOnly` と `aria-label` を付ける。
- 文言を伴わない意味のあるアイコンには `label` を渡す。文言と並ぶアイコンには何も付けない（既定で読み上げから外れる）。
- カードは内容に合った要素（`article`、`section`、`aside`）に付ける。

## 手順

1. 画面を部品に分解し、reference.md の部品で組めるか確かめる。
2. 書く。レイアウトは `vltStack` と `vltCluster` から始める。
3. 検査する。Claude Code のフックが入っていれば編集のたびに自動で走り、違反が返ってくる。入っていなければ自分で走らせる。

   ```bash
   npx voltage check src
   ```

   エラーは必ず直す。警告は意図的な場合だけ残し、その理由をユーザーに伝える。

4. 画面で見る。light と dark の両方で確認する（`<html data-theme="dark">`）。
5. **voltage にない部品が必要になったら、アプリ側で作り始める前にユーザーに相談する。** デザインシステムに足すべきか、そのアプリ固有のものかはユーザーが決める。作る場合もトークンだけで組む。

## よくある誤り

| 誤り                                                   | 正しい書き方                                                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `<vlt-button>保存</vlt-button>`                        | `<button vltButton>保存</button>`                                                  |
| `<button vltButton color="danger">`                    | `<button vltButton intent="danger">`                                               |
| `<button vltButton variant="primary">`                 | variant は見た目（solid / soft / outline / ghost）、色の意味は intent              |
| `<button vltButton size="small">`                      | `size="sm"`                                                                        |
| `<vlt-icon name="arrow-forward">`                      | `name="arrow_forward"`（小文字とアンダースコア）                                   |
| `<input vltInput placeholder="メール">`                | `<vlt-field label="メール"><input vltInput /></vlt-field>`                         |
| `<button vltButton><vlt-icon name="close" /></button>` | `<button vltButton iconOnly aria-label="閉じる">…</button>`                        |
| `padding: 16px`                                        | `padding: var(--vlt-space-4)`                                                      |
| `color: #666`                                          | `color: var(--vlt-color-text-secondary)`                                           |
| `var(--vlt-spacing-4)` / `var(--vlt-color-primary)`    | `var(--vlt-space-4)` / `var(--vlt-color-primary-solid)`（reference.md で確認する） |
| `.vlt-button { background: … }`                        | `.vlt-button { --vlt-button-bg: … }`                                               |
| 子に `margin-top` を付けて間隔を作る                   | 親に `vltStack gap="4"`                                                            |

## 組み立ての例

### フォーム

```html
<form vltStack gap="5" (ngSubmit)="save()">
  <vlt-field label="タイトル" [error]="titleError()">
    <input vltInput [formControl]="title" />
  </vlt-field>
  <vlt-field label="本文" hint="Markdown が使えます">
    <textarea vltInput rows="8" [formControl]="body"></textarea>
  </vlt-field>
  <label vltChoice><input type="checkbox" vltCheckbox [formControl]="published" /> 公開する</label>
  <div vltCluster justify="end">
    <button vltButton variant="ghost" intent="neutral" (click)="cancel()">キャンセル</button>
    <button vltButton type="submit" [loading]="saving()">保存</button>
  </div>
</form>
```

### 記事カードの一覧

```html
<div vltStack gap="4">
  @for (post of posts(); track post.id) {
  <article vltCard vltStack gap="2">
    <h2 class="post-title">{{ post.title }}</h2>
    <p class="post-meta">{{ post.date }}</p>
    <p>{{ post.excerpt }}</p>
    <div vltCluster>
      <a vltButton variant="outline" size="sm" [routerLink]="['/posts', post.id]">読む</a>
    </div>
  </article>
  }
</div>
```

```css
.post-title {
  font-size: var(--vlt-font-size-xl);
  line-height: var(--vlt-line-height-xl);
  font-weight: var(--vlt-font-weight-bold);
}

.post-meta {
  font-size: var(--vlt-font-size-sm);
  color: var(--vlt-color-text-muted);
}
```

### ページの見出しと操作

```html
<header vltCluster justify="between">
  <h1 class="page-title">記事</h1>
  <div vltCluster>
    <button vltButton variant="ghost" intent="neutral" iconOnly aria-label="絞り込み">
      <vlt-icon name="filter_list" />
    </button>
    <a vltButton routerLink="/posts/new"><vlt-icon name="add" />新規作成</a>
  </div>
</header>
```
