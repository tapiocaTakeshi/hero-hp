# 既存サイトの現状調査（File-searcher / 計画 タスク 1/11）

## 調査の範囲と前提

- 対象: ワークスペース内のソース、設定、既存の `.division/` 成果物。すべて読み取り専用で確認しました。
- 変更したのはこの `.division/FILE.md` だけです。ソース、設定、既存の仕様書・デザイン・履歴は変更していません。
- `npm run build`、dev サーバー、ブラウザ表示、コントラスト実測は未実施です。これらは「未確認」と明記しています。
- `.history` と `.firebase` は調査対象外です。
- 前回メモの内容は、下の「6. 前回メモ・上流文書との差分」で検証し直しました。

## 1. 既存の `.division/` 成果物

- `goal.md`: 目的の正本。今回は内容を読み直していません。
- `drift.md`: 2026-12-27 に実装を一度止めた記録。参考サイト division.he-ro.io の動きが確認されていないこと、U-10（フレーズアニメーションの採否）が未決であることを指摘しています。
- `specification.md`: 2026-12-27 初版に、HP-05（トップのフレーズ登場アニメーション）を差分追記した版（`changes.md` の記録より）。
- `design/`: `index.html`、`home.html` が存在します。`home.html` は本文の確認をしていません。
- `market-research.md`、`implementation-map.md`、`changes.md`、`REVIEW.md`、`LEADER.md`、`CODER.md`、`workflow.json`、`agents.json` が存在します。
- `history/` に design、market-research、specification の過去版があります。

## 2. 設定・ビルド

- `package.json:5-12`: scripts は `dev`、`start`、`build`（`astro check && astro build`）、`preview`、`astro`、`emulate`。テストと lint のスクリプトはありません。
- `package.json:3`: `"type": "module"`（ESM パッケージ）。
- `tailwind.config.js:2`: `module.exports` を使用（CommonJS 記法）。ESM パッケージ内での動作は **要検証**（ビルドで確認が必要）。
- `tailwind.config.js:8-11`: `theme.screens` は `md: 768px`、`lg: 1024px` のみ。`theme.screens` は既定値を置き換えるため、`sm` / `xl` / `2xl` は使えない状態です。
- `tailwind.config.js:13-19`: 色は `var(--bg-body)` などの CSS 変数を参照（値の定義元は `global.css`）。
- `tailwind.config.js:20-22`: フォントは `var(--font-base)`。
- `package.json:33`: `tailwindcss ^3.4.1`。
- `astro.config.mjs:13`: `isStatic` を Vercel / WORKERS_CI / CF_PAGES の環境変数で判定。
- `astro.config.mjs:17`: integrations は react、tailwind、lottie、partytown。
- `astro.config.mjs:25-28`: `isStatic` のとき `output: 'static'`、それ以外は node アダプター（server）。
- `package.json:20`: `@fontsource-variable/playfair-display` が依存に入っています。`MainLayout.astro:2` で読み込んでいるのは Outfit のみです。Playfair の使用箇所は **未検索**。

## 3. 共通レイアウト・ヘッダー・フッター

### 3-1. `src/layouts/MainLayout.astro`

- `:24`: `<html lang={lang} data-theme="dark">`。既定は dark です。
- `:26-33`: head に charset、viewport、description、generator、icon、apple-touch-icon、manifest、title があります。**OGP / Twitter Card のメタタグは見当たりません**（この範囲の確認）。
- `:18`: description の既定文。`src/pages/index.astro:6` は `title="He-ro"` のみで description を渡していないため、トップは既定文になります。
- `:34-50`: GA（G-8NV5FBEM5Z）と AdSense の script。保護対象です（変更しない）。
- `:54`: skip-link「本文へ移動」（`#main-content`）があります。
- `:57`: `<main id="main-content" tabindex="-1">`。`:76-78` で `main:focus` の outline を消しています。
- `:56`: `MorphBackground` をヘッダーの後に配置しています。
- `:80-96`: skip-link の表示は、フォーカス時のみ表示する仕組みです。

### 3-2. `src/components/Header.astro`

- `:5-14`: ナビ項目は News（/news）、Apps（/#apps）、Philosophy（/philosophy）、About（/about）、Contact（/contact）の 5 件。ホームへの独立した項目はありません（ロゴ `:19` が `/` へのリンク）。
- `:19`: ロゴ `<a>` に `aria-label="He-ro ホームページ"`。内部の img は `alt=""`（`:20-21`）。
- `:24-34`: `nav aria-label="メインメニュー"`。現在ページは `aria-current="page"`（`:11-13`）。
- `:36-43`: メニューボタンは `aria-label`、`aria-haspopup="dialog"`、`aria-controls="site-menu"` を持ちます。
- `:47-61`: モバイル用の `<dialog id="site-menu">`。中に閉じるボタン（`:48-49`）とナビがあります。
- `:63-78`: クリックで `showModal()` / `close()` を呼ぶスクリプト。フォーカスの戻し先は明示していません（ネイティブの挙動に任せています。**要ブラウザ確認**）。
- `:135-149`: メニューボタン・閉じるボタンは 2.75rem（44px）四方。
- `:204-206`: メニュー開放中は `html` の `overflow: hidden`。
- `:218`: モバイルメニューのリンク文字は `2rem`。
- `:229-261`: 768px 以上で `.main-nav` を表示し、メニューボタンを隠します。`.main-nav a`（`:240-247`）は `min-height: 2.75rem`。
- `:194-196`: メニューのアニメーション `0.25s`。reduced-motion の対象は `global.css:166-177` で一括して短縮されます。

### 3-3. `src/components/ThemeIcon.astro`

- `:1`: `aria-label="表示テーマを切り替える"` が固定文言です。現在のテーマ（`aria-pressed` や状態の文言）は持たせていません。
- `:3`: svg は `aria-hidden="true"`。
- `:26-27`: ボタンは 2.75rem 四方。
- `:52-76`: インラインスクリプト。`localStorage` の `site-theme` を読み、`data-theme` を設定します。既定は dark（`:60-62`）。
- **注意（要ブラウザ確認）**: HTML の既定は dark（`MainLayout.astro:24`）で、テーマの適用は後から行われます（`ThemeIcon.astro:52-76`）。light を選んだ利用者に、初回描画時の dark のちらつきが出る可能性があります。

### 3-4. `src/components/Footer.astro`

- `:14-48`: `<footer>`。内部に `nav aria-label="会社情報"`（`:16-27`）と `nav.legal aria-label="アプリごとの規約と方針"`（`:28-45`）。
- `:17`: 会社名の見出しは `h2`「He-ro」。`:32` でアプリ名も `h2`。
- `:36`: 法務リンクの `aria-label` は「アプリ名 + リンク名」。可視テキストはそのまま含まれます（ラベルと名前の一致は問題なし）。
- `:46`: コピーライトは `&copy; He-ro`（年の表記なし）。
- `:80-86`: フッターのリンクは `padding: var(--space-1) 0`、`min-width: 1.5rem`。タッチ領域の高さは 44px に届かない可能性があります（**要計測**）。
- `:98-100`: 法務リンクは、幅に関係なく常に 2 列（`repeat(2, minmax(0, 1fr))`）。長いラベル（「特定商取引法に基づく表記」など）は狭い幅で折り返します。
- `:9`: 「児童の安全に関する方針（CSAE）」は長いラベルです。

## 4. トップページ（`src/pages/index.astro` → `src/components/Main_HOME.astro`）

- `src/pages/index.astro:6-8`: `MainLayout` に `title="He-ro"` `lang="ja"`、中身は `Main_HOME` のみ。

### 4-1. ヒーロー（`:20-38`）

- `:22-24`: `h1.hero-title`。`sr-only` の全文（`Change yourself.`）と、視覚用の 2 語（`aria-hidden="true"`）の構成です。
- `:26-28`: リード文は日本語の長文（会社の説明）。アプリ名は出ていません。
- `:29`: 一次 CTA は「アプリを見る」（`href="#apps"`）のみ。
- `:31-36`: `ol.hero-chain`。4 行の短文（「環境が変われば行動が変わる。」など）。
- `:164`: ヒーローの最小高さは `calc(100svh - var(--header-height))`。
- `:174`: ヒーロー見出しのサイズは `clamp(2.75rem, 9vw, 8rem)` と直書き。トークン `--text-h1`（`global.css:45`、`clamp(2.25rem, 1.5rem + 2.6vw, 3.5rem)`）は使っていません。
- `:176`: `letter-spacing: -0.03em` も直書き。
- `:205-206`: `text-wrap: balance`、`word-break: auto-phrase`。
- `:279`: `.phrase-word` は `white-space: pre`。狭い幅での折り返しは **要確認**。

### 4-2. アプリ紹介（`:40-84`）

- `:43`: h2「Apps」（英語のみ）。`:44` のリード「Explore our ecosystem of applications」も英語のみです。
- `:48-81`: `apps`（`src/data/apps.ts`）を `map`。カードごとに `img alt=""`（`:51-58`）、アプリ名 h3（`:60`）、タグ（`:61`）、`dl.app-facts`（`:64-75`、対象と便益がある場合のみ）、リンク（`:76-78`）。
- `:52-55`: 表示は `4rem`（`:234-235`）だが、`width` / `height` 属性は元画像の `app.icon.size`（288〜500）。
- `:76-78`: リンク文言は「〜の詳細を見る」形式（`src/data/apps.ts:24,35,52`）。
- `:287`、`:303-311`: 行の登場アニメーションと、reduced-motion 時の `!important` 指定。
- `:36-45`: 1024px 以上で `grid-template-columns: 15rem minmax(0, 1fr) 13rem`。リンクは 3 列目（`:42-44`）。

### 4-3. 理念（`:86-111`）

- `:89`: h2「Our Philosophy」（英語のみ）。`:91` のリードは日本語。
- `:94-108`: 12 項目の `ol.item-grid`。項目は `h3`（日本語）と `p.small-text lang="en"`（`:102`）。`lang="en"` は正しく付いています。
- `:98`: 項目番号は `aria-hidden`。
- `:109`: 「理念をすべて読む」（`btn-secondary`）。

### 4-4. お問い合わせ（`:113-121`）

- `:115`: h2「お問い合わせ」。`:119` の CTA は `/contact`（`btn-primary`）。
- CTA は、ヒーロー（`:29`）、理念（`:109`）、お問い合わせ（`:119`）の 3 つのボタンが並びます。

### 4-5. スクリプト（`:123-158`）

- `:126`: `prefers-reduced-motion` を確認。
- `:127`: `[data-motion="section"]` の見出し（`:43`、`:89`、`:115`）を監視。
- `:129-157`: `IntersectionObserver` が使えるときだけ、`motion-ready` を付け、見出しを待機状態にします。失敗時は `showAll()`（`:131-135`）で即表示。
- `:142-143`: 交差したら `entered` にし、`unobserve`。

### 4-6. スタイル（`:160-301`）

- `:161-165`: `.hero` は grid、中央寄せ。
- `:211-216`: `.app-list` は単列。`:218-224` の `.app-card` は `padding: var(--space-8) 0`、上線あり。
- `:238-252`: `.app-facts`、`dd` は `--text-muted`。
- `:260-262`: `.philosophy-grid` の下余白は `var(--space-8)`。
- `:264-285`: 登場アニメーションは `transform` と `opacity` のみ（`:265-274`）。
- `:293-301`: 見出しの待機状態（`motion-ready`）。

## 5. 共通スタイル（`src/styles/global.css` と `src/styles/style.css`）

### 5-1. `global.css`

- `:4`: コメントでブレークポイントは 768px / 1024px の 2 つと宣言。
- `:7`: `color-scheme: dark`。既定は黒地（`:9-15`）。
- `:40-52`: タイポグラフィのトークン。見出し 3 段（`--text-h1` `:45`、`--text-h2` `:46`、`--text-h3` `:47`）、本文 `:48`、補足 `:49`。
- `:41-42`: フォントスタック（Outfit、Noto Sans JP、Hiragino、Yu Gothic UI、Meiryo）。日本語は Noto Sans JP を読み込んでいないため、端末のフォントに依存します（`MainLayout.astro:2` は Outfit のみ）。
- `:43`: `--weight-base: 300`、`:155` で `body` に適用。細字の本文が暗い背景で読みにくい可能性があります（**要確認**）。
- `:54-64`: 余白のトークン。`--space-1, 2, 3, 4, 6, 8, 12, 16, 24` の 9 段。`--space-5` などはありません。
- `:67`: `--content-width: 70rem`。`:68` `--radius: 1rem`。`:69` `--header-height: 4rem`。
- `:72-82`: 登場アニメーションのトークン（HP-05）。
- `:84-88`: 本文の line-height は 1.8（`:51`、`:85`）。`scroll-padding-top` は `:88`。
- `:91-109`: light テーマのトークン。`--text-muted: #4d4d4d`（`:97`）、`--focus-color: #1d4ed8`（`:100`）。
- `:111-116`: 768px 以上で `--section-gap` と `--page-gutter` を拡大。
- `:118-142`: アプリごとのアクセント `[data-app=...]`。`orchestra` を含む 6 件。
- `:159-163`: `:focus-visible` が **定義済み**（3px の outline、offset 3px）。
- `:166-177`: `prefers-reduced-motion` で `animation-duration: 0.01ms`、`transition-duration: 0.01ms`、`scroll-behavior: auto`。

### 5-2. `style.css`（`:1-120` のみ確認）

- `:6-8`: `.section` の余白は `var(--section-gap) var(--page-gutter)`。
- `:10-12`: `.section + .section` に上線。
- `:20-24`: `.section-header` の下余白は `var(--space-12)`。
- `:27-36`: `.page-title`、`.section-title`、`.item-title` の共通指定。
- `:38-49`: `.page-title` は `--text-h1`、`.section-title` は `--text-h2`、`.item-title` は `--text-h3`。
- `:51-56`: `.lead`、`.body-text` の最大幅は `--measure`（42em）。色は `--text-muted`。
- `:64-68`: `.app-label` の色は `--accent-ink`。
- `:78-95`: `.btn` は高さ 3rem 以上、`border-radius: 999px`、枠線 1px、`transition` は背景と文字色のみ。
- `:97-107`: `.btn-primary` と `.btn-secondary` の hover は `:not(:disabled):hover` で色反転。
- `:109-115`: `.btn:disabled` は破線、`--bg-surface`、`cursor: not-allowed`。
- `:117-`: `.text-link`（120 行以降は **未確認**）。

## 6. 前回メモ・上流文書との差分（検証結果）

| # | 上流の記載 | 実際のソース | 判定 |
|---|---|---|---|
| A | `specification.md` と前回メモ: 「`:focus-visible` 未定義」 | `global.css:159-163` に定義あり | **誤り**。修正が必要 |
| B | `specification.md`: 「`prefers-reduced-motion` は `Main_PHILOSOPHY.astro` の 2 箇所のみ」 | `@media (prefers-reduced-motion)` は `global.css:166`、`Main_HOME.astro:303`。JS では `Main_HOME.astro:126`、`MorphBackground.astro:15`。`Main_PHILOSOPHY.astro` では見つからず | **誤り**。修正が必要 |
| C | 前回メモ: 「640/767/768/900/968/1024px が混在」 | `src` 内の `@media` は 768px と 1024px のみ（`Header.astro`、`Footer.astro`、`Main_HOME.astro`、`Main_NEWS.astro`、`Main_PHILOSOPHY.astro`、`global.css`、`style.css`） | **誤り**（Tailwind のクラス `md:` `lg:` の使用箇所は **未確認**） |
| D | `specification.md` の RS: 375 / 768 / 1280px | 1280px の `@media` はなし。コンテンツ幅は `global.css:67`（70rem） | 仕様側の基準と実装が一致していない（要判断） |
| E | 前回メモ: 「global.css と style.css の変数重複」「.header の二重定義」 | `style.css` の全行は未確認。`.header` は `Header.astro:81` に定義 | **未確認** |
| F | 前回メモ: 「Orchestra タグ 'ID E' の要確認」 | `apps.ts` の Orchestra 定義は未確認（`apps.ts` は 60 行目以降を読んでいない） | **未確認** |
| G | 前回メモ: 「Contact の重複」 | `Main_HOME.astro:113-121` の CTA と、フッターの「お問い合わせ」（`Footer.astro:8`）。重複の扱いは要判断 | 事実として確認、評価は未確認 |
| H | 前回メモ: 「tailwind.config.js の CommonJS 不整合」 | `tailwind.config.js:2` と `package.json:3` | **要検証**（ビルドで確認） |

## 7. 画像・動画

- 6 MB 以上の大きな資産（`public/` 直下、`find -size +300k` の結果）:
  - `Riddle_promo.mp4`: 14.2 MB
  - `Riddle_ad_1.mp4`: 7.1 MB
  - `20250605_0052_Rainbow Adventure Unfolds_simple_compose_...mp4`: 5.8 MB
  - `20250605_0048_Bright Ideas Animated_simple_compose_...mp4`: 5.2 MB
  - `He-ro_icon_white.png`: 1.5 MB
  - `He-ro_icon.png`: 1.5 MB
- `Header.astro:20-21`: ヘッダーのアイコンは `He-ro_icon_96.png` と `He-ro_icon_white_96.png`（96px 版）を使用。1.5 MB の原本の参照箇所は **未確認**。
- `src/components/Main_RIDDLE.astro:64-69`: `<video>` に `poster="/Riddle_promo_poster.jpg"`、`aria-label="Riddle紹介動画"`。`public/Riddle_promo_poster.jpg` は存在します。`preload`、`source`、字幕 `track` の有無は **未確認**（`:60-75` 以外は未読）。
- 2 本の `20250605_*.mp4` の参照先は **未検索**（該当なし、または未確認）。
- `apps.ts:23,34,51`: アプリアイコンの元画像サイズは 288、500、500。`Main_HOME.astro:236` では 4rem（64px）で表示。
- `Main_PHILOSOPHY.astro:447-449`: 図版の `alt` に長い説明文が入っています（`alt` の長さは妥当性の検討が必要）。

## 8. 内部リンクと参照アセット

- `src/pages` の直下は 19 ファイル（about、contact、csae、index、news、palette.astro、philosophy、playhub、privacypolicy_playhub / prompty / riddle / summaries、prompty、riddle、specialcommercialtransactionlaw_riddle、summaries_app_description、termsofservice_playhub / prompty / riddle）。`src/pages/palette/` に `privacy.astro` と `privacy/en.astro`。
- 文字列の `href="/..."` を grep した結果（`src` 全体）: `/contact` 12 件、`/palette/privacy` 4 件、`/philosophy` 2 件、`/palette/privacy/en` 2 件、`/palette` 2 件、`/about` 1 件、`/` 1 件。対応するページファイルはすべて存在しました。
- `apps.ts:28,39-44,56-57` の法務リンク（`/palette/privacy`、`/privacypolicy_riddle`、`/termsofservice_riddle`、`/specialcommercialtransactionlaw_riddle`、`/privacypolicy_prompty`、`/termsofservice_prompty`）は、対応するファイルが存在します。
- **未確認**: `apps.ts` の 60 行目以降（Playhub、Summaries、Orchestra）の内部リンク。`Main_*.astro` 内の `href={...}` 式による動的リンク。
- `Main_CONTACT.astro:24`: `<fieldset class="form" aria-describedby="form-notice" disabled>`。フォーム全体が無効化されています（問い合わせフォームは送信できない状態）。
- `Main_PALETTE.astro:72`、`Main_PP_PALETTE.astro:10`: `/palette/privacy/en` へのリンクに `lang="en"`。

## 9. アクセシビリティ・動き（事実）

- 見出し階層（トップ）: h1（`Main_HOME.astro:22`）→ h2（`:43`、`:89`、`:115`）→ h3（`:60`、`:101`）。
- ランドマーク: `header`（`Header.astro:17`）、`main`（`MainLayout.astro:57`）、`footer`（`Footer.astro:14`）。ナビには `aria-label`（`Header.astro:24`、`Footer.astro:16,28`）。
- 装飾要素: ヘッダーのアイコン `alt=""`（`Header.astro:20-21`）、アプリアイコン `alt=""`（`Main_HOME.astro:53`）、項目番号 `aria-hidden`（`Main_HOME.astro:98`）、背景の canvas `aria-hidden`（`MorphBackground.astro:8`）、テーマアイコン `aria-hidden`（`ThemeIcon.astro:3`）。
- フォーカス表示: `global.css:159-163` で統一。
- 動きの制御: `global.css:166-177`（全体）、`Main_HOME.astro:303-311`（トップ専用）、JS 側は `Main_HOME.astro:126`、`MorphBackground.astro:15`。
- `Main_PHILOSOPHY.astro:394,403`: `aria-label="ページ内リンク"`、`aria-labelledby="vision-title"`。
- 読み上げ上の注意: `ThemeIcon.astro:1` のボタンは状態を持たない固定ラベル。

## 10. UX / UI で問題になりそうな箇所（事実ベース・優先度は Researcher が確定）

| # | 箇所 | 事実 | 想定される問題 | 目安 |
|---|---|---|---|---|
| 1 | `Main_HOME.astro:27-29` | ファーストビューのリードは会社の説明で、アプリ名が出ない。一次 CTA は「アプリを見る」 | 何のサービスか伝わりにくい可能性 | 高 |
| 2 | `Main_CONTACT.astro:24` | フォーム全体が `disabled` | 問い合わせ手段が実質メールのみ | 高（要判断） |
| 3 | `Main_HOME.astro:43-44,89` | 英語の見出しと英語のリード（日本語ページ内） | 言語の混在で見出しの意味が伝わりにくい | 中 |
| 4 | `Main_HOME.astro:174,176` | ヒーローのサイズと字間を直書き（トークン未使用） | タイポ階層の不統一 | 中 |
| 5 | `global.css:155`、`global.css:43` | 本文の font-weight 300、日本語フォントは端末依存 | 暗背景での可読性 | 中（要確認） |
| 6 | `ThemeIcon.astro:1` | 固定のラベル、状態（pressed）を持たない | 支援技術で現在のテーマが分からない | 中 |
| 7 | `MainLayout.astro:24`、`ThemeIcon.astro:52-76` | 既定 dark、保存値は後から適用 | 初回描画のちらつき（light 利用者） | 中（要ブラウザ確認） |
| 8 | `index.astro:6`、`MainLayout.astro:26-33` | トップの description は既定文、OGP なし | 共有時の見栄え | 低〜中 |
| 9 | `Footer.astro:98-100` | 法務リンクは常に 2 列 | 狭い幅で長いラベルが折り返して窮屈 | 低〜中（要確認） |
| 10 | `Footer.astro:80-86` | リンクのタッチ領域が小さい可能性 | モバイルの操作性 | 低〜中（要計測） |
| 11 | `Main_HOME.astro:51-58,236` | 表示 64px に対し、`width` 属性は 288〜500 | 画像の無駄（ファイルサイズは未確認） | 低 |
| 12 | `Footer.astro:46` | 年の表記がない | 低 | 低 |
| 13 | `Main_HOME.astro:29,109,119` | 主要 CTA が 3 つ（色と形は同じ系統） | 主従の区別が弱い可能性 | 低〜中（要判断） |

## 11. 保護対象（変更しない）

- GA（`MainLayout.astro:34-45`）と AdSense（`:46-50`）。
- `astro.config.mjs:13-28` の `isStatic` 分岐。
- `Footer.astro:9` などの法務・CSAE の文面と、`apps.ts` の法務リンク。
- `public/ads.txt`、`public/app-ads.txt`。
- `firebase.json`、`.firebaserc`、`wrangler.jsonc`、`apphosting.yaml`（未読。存在のみ確認）。

## 12. 次タスクへの引き継ぎ

- **Researcher（優先度表の確定）**: 上の表（§10）を基に、問題点の優先度を付ける。表の「要確認」「要ブラウザ確認」は、ビルドまたはスクリーンショットで確かめてから判定する。
- **Writer（仕様書の差分更新）**: §6 の A、B、C、D を先に直す。特に「:focus-visible 未定義」「reduced-motion は Main_PHILOSOPHY のみ」は現状と一致しない。
- **Designer**: ヒーローの見出しサイズ（§4-1、`Main_HOME.astro:174`）を `--text-h1` などのトークンに揃えるかを決める。英語の小見出しの扱い（§4-2、4-3）。
- **Coder**: 既存機能を変えない範囲で、`Main_HOME.astro`、`ThemeIcon.astro`、`MainLayout.astro`、`global.css`、`style.css` が候補。`Main_CONTACT.astro:24` の disabled はユーザー判断が必要なので、変更前に確認すること。
- **未確認のまま残す項目**: §2 の `tailwind.config.js` の CommonJS、§5-2 の `style.css` 120 行以降、§7 の動画の `preload` / `track`、§8 の `apps.ts` 60 行目以降と `href` の動的式、ビルド結果、ブラウザでの表示。

## 変更履歴

- 2026-12-27（File-searcher、計画 1/11）: 初版。ソースを行番号付きで確認し、前回メモと上流文書の誤り（A、B、C）を検証。ソースは変更していません。
