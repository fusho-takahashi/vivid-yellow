<!-- このファイルは harness/build-reference.mjs が生成する。直接編集しないこと。 -->

# voltage リファレンス

部品とトークンの完全な一覧。ここにないものは voltage に存在しない。

## 部品

| 部品 | 書き方 | 用途 |
| --- | --- | --- |
| [Button](#button) | `<button vltButton>` `<a vltButton>` | 押して何かを実行するもの。遷移なら `<a vltButton routerLink>`、操作なら `<button vltButton>`。 |
| [Icon](#icon) | `<vlt-icon>` | Material Symbols Outlined のアイコン。色は currentColor を引き継ぐ。 |
| [Field](#field) | `<vlt-field>` | 入力欄にラベル・説明・エラーを付ける。a11y の関連付け（for / aria-describedby / aria-invalid）を自動で行う。 |
| [Input](#input) | `<input vltInput>` `<textarea vltInput>` | テキスト入力。ネイティブ要素のままなので Angular Forms がそのまま効く。 |
| [Checkbox](#checkbox) | `<input type="checkbox" vltCheckbox>` | オン・オフの選択。`label[vltChoice]` で文言と一緒に包む。 |
| [Radio](#radio) | `<input type="radio" vltRadio>` | 排他的な選択。fieldset と legend でまとめる。 |
| [Choice](#choice) | `<label vltChoice>` | チェックボックス・ラジオと文言をまとめる label。無効状態は自動で反映される。 |
| [Card](#card) | `[vltCard]`（要素は自由） | 見た目だけのコンテナ。要素は意味で選ぶ（記事なら article、まとまりなら section）。 |
| [Stack](#stack) | `[vltStack]`（要素は自由） | 縦積み。子要素の間隔を揃える。子に margin を書かない。 |
| [Cluster](#cluster) | `[vltCluster]`（要素は自由） | 横並びで、入り切らなければ折り返す。ボタンの列、タグ、ツールバー。 |

### Button

`<button vltButton>` `<a vltButton>` — 押して何かを実行するもの。遷移なら `<a vltButton routerLink>`、操作なら `<button vltButton>`。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `variant` | `solid` `soft` `outline` `ghost` | `solid` |
| `intent` | `primary` `danger` `warning` `success` `neutral` | `primary` |
| `size` | `sm` `md` `lg` | `md` |
| `loading` | 真偽値（属性だけ書けば true） | — |
| `disabled` | 真偽値（属性だけ書けば true） | — |
| `iconOnly` | 真偽値（属性だけ書けば true） | — |

上書きに使える公開プロパティ: `--vlt-button-bg`, `--vlt-button-bg-hover`, `--vlt-button-fg`, `--vlt-button-fg-hover`, `--vlt-button-border`, `--vlt-button-shadow`

存在しない入力（取り違えやすい）: `color` → intent、`theme` → intent、`kind` → variant、`appearance` → variant、`fill` → variant

- iconOnly のボタンには aria-label（または aria-labelledby）が必須
- type を書かなければ button になる。送信ボタンだけ type="submit" と明示する
- loading 中はフォーカスを保ったまま aria-busy になる。disabled を併用しない

```html
<button vltButton variant="outline" intent="danger" (click)="remove()">
  <vlt-icon name="delete" />削除
</button>
```

### Icon

`<vlt-icon>` — Material Symbols Outlined のアイコン。色は currentColor を引き継ぐ。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `name` | 文字列（`^[a-z0-9_]+$`） | 必須 |
| `label` | 文字列 | — |
| `filled` | 真偽値（属性だけ書けば true） | — |

上書きに使える公開プロパティ: `--vlt-icon-size`, `--vlt-icon-fill`, `--vlt-icon-weight`

存在しない入力（取り違えやすい）: `icon` → name、`size` → --vlt-icon-size（CSS）

- 既定では aria-hidden。文言を伴わず意味を持つアイコンにだけ label を渡す
- アイコン名は小文字とアンダースコア（arrow_forward）。ハイフンや大文字は使えない

```html
<vlt-icon name="arrow_forward" />
```

### Field

`<vlt-field>` — 入力欄にラベル・説明・エラーを付ける。a11y の関連付け（for / aria-describedby / aria-invalid）を自動で行う。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `label` | 文字列 | — |
| `hint` | 文字列 | — |
| `error` | 文字列 | — |

存在しない入力（取り違えやすい）: `description` → hint、`helperText` → hint、`errorMessage` → error

- 中に vltInput を 1 つだけ置く
- error に文字列が入っている間だけ不正状態になる。エラーがなければ null を渡す

```html
<vlt-field label="メールアドレス" hint="確認メールを送ります" [error]="emailError()">
  <input vltInput type="email" [formControl]="email" />
</vlt-field>
```

### Input

`<input vltInput>` `<textarea vltInput>` — テキスト入力。ネイティブ要素のままなので Angular Forms がそのまま効く。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `id` | 文字列 | — |
| `size` | `sm` `md` `lg` | `md` |
| `invalid` | 真偽値（属性だけ書けば true） | — |

上書きに使える公開プロパティ: `--vlt-input-bg`, `--vlt-input-border`

- vlt-field の中に置く。置けない場合は aria-label か aria-labelledby を付ける
- スマートフォン向けの画面では size="sm" を使わない（14px の入力欄は iOS がフォーカス時に拡大する）

```html
<input vltInput type="search" aria-label="記事を検索" />
```

### Checkbox

`<input type="checkbox" vltCheckbox>` — オン・オフの選択。`label[vltChoice]` で文言と一緒に包む。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `size` | `sm` `md` `lg` | `md` |

付けられる要素: `type="checkbox"` の `<input>`

- label[vltChoice] で包み、文言をクリック対象に含める

```html
<label vltChoice><input type="checkbox" vltCheckbox [(ngModel)]="agreed" /> 利用規約に同意する</label>
```

### Radio

`<input type="radio" vltRadio>` — 排他的な選択。fieldset と legend でまとめる。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `size` | `sm` `md` `lg` | `md` |

付けられる要素: `type="radio"` の `<input>`

- 同じ name を持つ組を <fieldset> と <legend> でまとめる
- label[vltChoice] で包む

```html
<fieldset vltStack gap="2">
  <legend>公開範囲</legend>
  <label vltChoice><input type="radio" vltRadio name="visibility" value="public" /> 全体に公開</label>
  <label vltChoice><input type="radio" vltRadio name="visibility" value="private" /> 非公開</label>
</fieldset>
```

### Choice

`<label vltChoice>` — チェックボックス・ラジオと文言をまとめる label。無効状態は自動で反映される。

```html
<label vltChoice><input type="checkbox" vltCheckbox /> 新着記事を受け取る</label>
```

### Card

`[vltCard]`（要素は自由） — 見た目だけのコンテナ。要素は意味で選ぶ（記事なら article、まとまりなら section）。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `padding` | `none` `sm` `md` `lg` | `md` |
| `elevation` | `flat` `raised` | `flat` |

上書きに使える公開プロパティ: `--vlt-card-bg`, `--vlt-card-border`, `--vlt-card-shadow`

存在しない入力（取り違えやすい）: `shadow` → elevation、`variant` → elevation

- <div vltCard> で済ませず、内容に合った要素（article / section / aside）に付ける

```html
<article vltCard vltStack gap="3">
  <h2>{{ post.title }}</h2>
  <p>{{ post.excerpt }}</p>
</article>
```

### Stack

`[vltStack]`（要素は自由） — 縦積み。子要素の間隔を揃える。子に margin を書かない。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `gap` | `0` `1` `2` `3` `4` `5` `6` `8` `10` `12` `16` `24` | `4` |
| `align` | `start` `center` `end` `stretch` `baseline` | `stretch` |

存在しない入力（取り違えやすい）: `spacing` → gap、`space` → gap、`direction` → vltCluster（横並び）

```html
<section vltStack gap="6">…</section>
```

### Cluster

`[vltCluster]`（要素は自由） — 横並びで、入り切らなければ折り返す。ボタンの列、タグ、ツールバー。

| 入力 | 値 | 既定 |
| --- | --- | --- |
| `gap` | `0` `1` `2` `3` `4` `5` `6` `8` `10` `12` `16` `24` | `2` |
| `align` | `start` `center` `end` `stretch` `baseline` | `center` |
| `justify` | `start` `center` `end` `between` | `start` |

存在しない入力（取り違えやすい）: `spacing` → gap、`space` → gap、`wrap` → （常に折り返す）

```html
<div vltCluster justify="end">
  <button vltButton variant="ghost">キャンセル</button>
  <button vltButton type="submit">保存</button>
</div>
```

## トークン

### 用途の目安

| トークン | 用途 |
| --- | --- |
| `--vlt-color-bg-canvas` | ページ全体の背景 |
| `--vlt-color-bg-surface` | カード・パネルなど、canvas の上に載る面 |
| `--vlt-color-bg-raised` | モーダル・ポップオーバーなど、さらに手前に浮く面 |
| `--vlt-color-bg-subtle` | 薄い塗り。ホバー、選択中の行、コードブロック |
| `--vlt-color-bg-inverse` | 反転した面。ツールチップ、トースト |
| `--vlt-color-text-primary` | 本文 |
| `--vlt-color-text-secondary` | 補足。メタ情報、説明文 |
| `--vlt-color-text-muted` | もっとも控えめな文字。プレースホルダ、日付 |
| `--vlt-color-text-inverse` | bg-inverse の上の文字 |
| `--vlt-color-border-default` | 区切り線、カードの枠 |
| `--vlt-color-border-strong` | 入力欄の枠など、境界として認識させたい線 |
| `--vlt-color-focus-ring` | フォーカスリング。ブランド色に連動しない |
| `--vlt-color-{intent}-solid` | 塗り。intent は primary / danger / warning / success / neutral |
| `--vlt-color-{intent}-on-solid` | solid の上の文字。intent ごとに白と黒が違うので必ずこれを使う |
| `--vlt-color-{intent}-fg` | 塗らないときの文字色（リンク、outline） |
| `--vlt-color-{intent}-subtle` | 薄い背景（バッジ、アラート） |
| `--vlt-color-{intent}-on-subtle` | subtle の上の文字 |
| `--vlt-space-{step}` | 余白。step は 0 1 2 3 4 5 6 8 10 12 16 24（4px 単位） |
| `--vlt-font-size-{size}` | 文字サイズ。xs sm md lg xl 2xl 3xl。行高 --vlt-line-height-{size} と必ずペアで使う |
| `--vlt-radius-{size}` | 角丸。sm md lg full |
| `--vlt-shadow-{size}` | 影。sm md lg。dark では自動で調整される |
| `--vlt-control-height-{size}` | ボタン・入力欄の高さ。sm md lg |
| `--vlt-color-control-border` | ボタン・入力欄・raised カードの枠の色。既定テーマでは透明、ブランドテーマが付ける |
| `--vlt-border-width` | 枠の太さ。ブランドテーマで変わる（vivid-yellow は 2px）。自前の枠線もこれに合わせる |
| `--vlt-control-shadow` | ボタンと入力欄の影。既定テーマでは none |

### 一覧

**色（セマンティック）**

`--vlt-color-primary-solid` `--vlt-color-primary-solid-hover` `--vlt-color-primary-on-solid` `--vlt-color-primary-fg` `--vlt-color-primary-subtle` `--vlt-color-primary-on-subtle` `--vlt-color-bg-canvas` `--vlt-color-border-default` `--vlt-color-border-strong` `--vlt-color-control-border` `--vlt-color-bg-surface` `--vlt-color-bg-raised` `--vlt-color-bg-subtle` `--vlt-color-bg-inverse` `--vlt-color-text-primary` `--vlt-color-text-secondary` `--vlt-color-text-muted` `--vlt-color-text-inverse` `--vlt-color-focus-ring` `--vlt-color-danger-solid` `--vlt-color-danger-solid-hover` `--vlt-color-danger-on-solid` `--vlt-color-danger-fg` `--vlt-color-danger-subtle` `--vlt-color-danger-on-subtle` `--vlt-color-warning-solid` `--vlt-color-warning-solid-hover` `--vlt-color-warning-on-solid` `--vlt-color-warning-fg` `--vlt-color-warning-subtle` `--vlt-color-warning-on-subtle` `--vlt-color-success-solid` `--vlt-color-success-solid-hover` `--vlt-color-success-on-solid` `--vlt-color-success-fg` `--vlt-color-success-subtle` `--vlt-color-success-on-subtle` `--vlt-color-neutral-solid` `--vlt-color-neutral-solid-hover` `--vlt-color-neutral-on-solid` `--vlt-color-neutral-fg` `--vlt-color-neutral-subtle` `--vlt-color-neutral-on-subtle`

**余白**

`--vlt-space-0` `--vlt-space-1` `--vlt-space-2` `--vlt-space-3` `--vlt-space-4` `--vlt-space-5` `--vlt-space-6` `--vlt-space-8` `--vlt-space-10` `--vlt-space-12` `--vlt-space-16` `--vlt-space-24`

**文字**

`--vlt-font-sans` `--vlt-font-mono` `--vlt-font-size-xs` `--vlt-font-size-sm` `--vlt-font-size-md` `--vlt-font-size-lg` `--vlt-font-size-xl` `--vlt-font-size-2xl` `--vlt-font-size-3xl` `--vlt-line-height-xs` `--vlt-line-height-sm` `--vlt-line-height-md` `--vlt-line-height-lg` `--vlt-line-height-xl` `--vlt-line-height-2xl` `--vlt-line-height-3xl` `--vlt-font-weight-normal` `--vlt-font-weight-medium` `--vlt-font-weight-bold`

**角丸・影**

`--vlt-radius-sm` `--vlt-radius-md` `--vlt-radius-lg` `--vlt-shadow-sm` `--vlt-shadow-md` `--vlt-shadow-lg` `--vlt-radius-full`

**コントロール・フォーカス**

`--vlt-control-shadow` `--vlt-control-shadow-active` `--vlt-control-press` `--vlt-control-height-sm` `--vlt-control-height-md` `--vlt-control-height-lg` `--vlt-focus-ring-width` `--vlt-focus-ring-offset`

**重なり順**

`--vlt-z-dropdown` `--vlt-z-sticky` `--vlt-z-overlay` `--vlt-z-modal` `--vlt-z-toast`

**モーション**

`--vlt-duration-fast` `--vlt-duration-base` `--vlt-duration-slow` `--vlt-ease-out` `--vlt-ease-in-out`

**プリミティブ（直接使わない）**: `--vlt-{neutral|blue|yellow|red|orange|green}-{50…950}`。参照すると検査でエラーになる。
