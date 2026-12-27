# 変更履歴 (マーケットリサーチ・仕様書・デザイン)

生きた文書を更新するたびに、何を・なぜ変えたかを記録します。新しい記録は下に追加されます。
基準は .division/goal.md (ユーザーが最初に決めた目的) です。前の版は .division/history/ に残っています。

## 2026-12-27T05:38:31Z — マーケットリサーチ (.division/market-research.md)
- 担当: 2. [Searcher] デザイン動向と参考事例の収集
- 依頼: デザインを改善して
- 何を・なぜ: ## 調査メモ：デザイン動向と参考事例 **前提:** 依頼文の記載から、He-roはRiddle、Promptyなど複数の自社アプリを紹介する日本語サイトと想定します。対象地域は日本です。**確認日: 2026年12月27日** 以下は外部情報に基づく調査です。プロジェクト内ファイルは今回参照していません。 ### 1. 複数アプリを紹介するサイトの参考事例 各サイトの構成は公開ページで確認した範囲の要約です。CTAや信頼要素は、ページ上で確認できたもののみ記載しています。 | サイト | 構成・ヒーロー | アプリ一覧・CTA | 信頼要素・参考点 | |---|---|---|---| | **Algorist** | 「日常の不便をアプリで解決する」という会社の価値を冒頭で提示。 | 複数アプリを、アプリ名・短い説明・対応端末・個別サイトへのリンク付きで掲載。 | 日本のソフトウェア会社であることと、アプリごとの用途が伝わる。多数のアプリを整理して見せる例。出典: Algorist公式, 確認日 2026-12-27, https://algorist.jp/en/ | | **Sakai System and Consulting** | 「Borderless Digital Experiences」を掲げ、グローバル展開を訴求。 | 複数アプリを個別の短い説明とともに紹介し、会社情報・問い合わせへつなぐ。 | 東京拠点、会社情報、問い合わせ先を掲載。運営主体の確認しやすさが参考になる。出典: 公式サイト, 更新表示 2026-12-21, https://www.sakai-sc.com/ | | **AppSeed** | 「Small ideas. Everyday delight.」で会社の世界観を短く提示。 | アプリを用途・便益の短い説明とともに紹介し、「Meet the app」リンクで詳細へ誘導。 | 会社概要、設立日、事業内容を掲載。世界観と会社情報を両立している。出典: AppSeed公式, 更新表示 2026-12-22, https://app-seed.com/en/company/ | | **Pohoda** | 「日常向けのシンプルなiOSアプリ」という対象と価値を簡潔に表現。 | 自社アプリを中心に紹介。事業者向けのアプリ開発案内も掲載。 | 自社アプリを開発・運営するプロダクトスタジオであることを説明。個人向けアプリと法人向け窓口の分け方が参考になる。出典: Pohoda公式, 更新表示 2026-12-26, https://pohoda.jp/en/ | | **Flatbitstudio** | デザイン・開発会社としての位置付けを示し、作品を視覚中心に見せる。 | アプリ・ゲームなどをプロジェクト単位で紹介し、各作品の個別情報へ誘導。 | 自社で企画・開発・運営することを説明。スクリーンショットや作品の世界観を前面に出す例。出典: 公式サイト, 更新表示 2026-12-26, https://flatbitstudio.com/en/ | **観察からの示唆:** 複数アプリを扱うサイトでは、「会社の価値を伝えるヒーロー」と「各アプリを短く比較できる一覧」を分ける構成が使いやすそうです。アプリカードは、アプリ名・誰向けか・解決すること・詳細またはストアへのCTAを揃えると、一覧の見比べやすさを高められます。これは上記事例を踏まえた設計上の提案で、各サイトの効果を定量検証したものではありませ
- 差分: +70 / -0 行 (新規作成)

## 2026-12-27T05:40:32Z — 仕様書 (.division/specification.md)
- 担当: 4. [Writer] デザイン改善の仕様書作成
- 依頼: デザインを改善して
- 何を・なぜ: `.division/specification.md` を新規作成しました（220行）。既存の仕様書はなかったため、新規作成です。 **内容** - 目的・前提（P-01〜P-06）、対象ユーザー（主対象は仮説）、主要行動 - 対象ページ: `src/pages/` の 18 ページを区分ごとに列挙。URL は変更しない - ページ別要件（DS/HP/CO/AP/CT/LG）: 現状、変更後、理由、優先度を記載。現状は FILE.md と実ファイル確認に基づく（`@media` の分岐箇所、`prefers-reduced-motion` が `Main_PHILOSOPHY.astro` の 2 箇所のみ、`:focus-visible` 未定義、`public/` の動画と poster） - 共通要件: 配色（CL）、文字（TY）、余白 4px 基準（SP）、コンポーネント統一（CP）、レスポンシブ 375/768/1280px（RS）、WCAG 2.2 AA（AC）、Core Web Vitals（PF） - 維持する要素（K-01〜K-09）: URL、掲載情報の意味、SEO 情報、ads.txt / app-ads.txt、解析・広告タグ、法務文面、問い合わせ先、`isStatic` 分岐、Firebase/Cloudflare 設定、ブランド基調 - 受け入れ条件 AT-01〜AT-16（合否で判定できる形） - 未決事項 U-01〜U-09 と、要件に含めない提案 P-A〜P-D（新機能は対象外） - 変更履歴に 2026-12-27 の初版を記録 **前提・未確認事項** - `goal.md` は変更していません。目的「デザインを改善して」と本書の範囲は矛盾していません。 - P-01 の「Tailwind CSS v3 系」は、履歴ファイル上の記載（`^3.4.1`）に基づく推定です。現在の `package.json` での確認は未実施です。 - 対象ユーザー、参考事例の効果、ヒーロー動画の採用は未確認です。仕様書上でも仮説または未決として扱っています。 - 実績や数値は新規に作成していません。 - 色変数の正、ブレークポイントの統一値、フッターとヘッダーのナビ項目、ヒーローが動画を使っているかは、designer・coder が実ファイルで確定する必要があります（U-01〜U-05）。 **次の工程への引き継ぎ** - designer は 4 章と 5 章、未決事項 U-01 / U-04 から着手してください。 - coder は AT-01〜AT-11 をビルドと差分確認で検証してください。
- 差分: +219 / -0 行 (新規作成)

## 2026-12-27T05:43:36Z — デザイン (.division/design/ (index.html と各画面の HTML))
- 担当: 5. [Designer] UIデザインの作成
- 依頼: デザインを改善して
- 何を・なぜ: `index.html` を新規作成し、色・書体・余白のトークン、共通コンポーネント、操作方法、レスポンシブ原則を一箇所に定義します。
- 差分: +5 / -0 行 (新規作成)

## 2026-12-27T17:00:20Z — 仕様書 (.division/specification.md)
- 担当: 4. [Writer] フレーズアニメーションの仕様を追記
- 依頼: https://division.he-ro.io/みたいにアニメーションを追加してトップページのフレーズに関して
- 何を・なぜ: `.division/specification.md` に、トップページのフレーズアニメーション仕様（HP-05）を差分追記しました。既存の内容は削除していません。 変更箇所: - **PF-04**: 「重いアニメーションは追加しない」は残し、HP-05 の transform / opacity のみの軽量な登場演出だけを例外として注記しました。 - **HP-05（4.2 トップページ節の末尾に追加）**: 対象は `h1.hero-title`（PA-T1、読み込み時）、`ol.hero-chain > li`（PA-T2、読み込み時、1件ずつ時間差）、`h2.section-title`（PA-T3、画面内に入った時）の3つです。対象外、分割単位（日本語は句単位、英語は単語単位）、初期状態と最終状態、duration / delay / stagger / easing、1回再生、開始条件、JS無効時のフォールバック、reduced-motion 時の即時表示、`aria-hidden` と sr-only による読み上げ対策、transform / opacity のみ・新規ライブラリなし、LCP 計測、375px での横スクロール防止を定義しました。 - **受け入れ基準 AT-17〜AT-23**: 既存の AT-01〜AT-16 の後に追加しました。 - **未決事項 U-10・U-11**: U-10 は HP-05 の採用可否（既存の Minimal 方針と PF-04 注記の整合をユーザーが判断）、U-11 は数値の確定（designer）です。 - **変更履歴**: 2026-12-27 の追記行を1行加えました。 理由と注意: - 依頼「トップページのフレーズにアニメーションを追加」を仕様化するためです。 - 参考サイト（division.he-ro.io）の動きは Searcher 調査で確認できていません。duration・delay・easing の数値は既定値（提案値）で、designer が確定する前提です。 - 過去に登場アニメーションを全廃した判断（REVIEW.md、implementation-map.md）や PF-04 と衝突するため、採用するかどうかはユーザー判断が必要です（U-10）。 - `goal.md` は変更していません。 - 検証: 編集は各 edit_file が成功したことのみ確認しました。仕様書全体の再読込による体裁確認は行っていません。 - 仕様書の変更のみで、プロジェクトのソースは変更していません。
- 差分: +42 / -0 行 (前の版: .division/history/specification/2026-12-27T16-58-26-905Z/)

## 2026-12-27T17:07:53Z — デザイン (.division/design/ (index.html と各画面の HTML))
- 担当: 5. [Designer] フレーズアニメーションのモーション設計
- 依頼: https://division.he-ro.io/みたいにアニメーションを追加してトップページのフレーズに関して
- 何を・なぜ: フレーズアニメーションのモーション設計を `.division/design/` に反映しました。プロジェクトのソースコード、goal.md、仕様書は変更していません。 ### 更新ファイル - `.division/design/index.html`：暫定プレースホルダーを現行サイトの配色・書体・余白に基づくデザインシステムへ更新し、HP-05の時間軸、状態別の見た目、モーショントークン、実装用CSS、レスポンシブ・読み上げ・フォールバック規則を追加。 - `.division/design/home.html`：同じトークンを使う自炊なしのトップページモックを新規作成。ヒーローの連続登場と、IntersectionObserverによるセクション見出しの1回だけの登場を確認可能。 ### Coder用の確定値 | 対象 | 分割・登場順 | delay / stagger | duration | 移動量 | easing | |---|---|---|---|---|---| | PA-T1 `h1.hero-title` | `Change ` → `yourself.` の2語。文字分割なし | 0ms / 80ms | 各600ms | 12px→0 | `cubic-bezier(.22, 1, .36, 1)` | | PA-T2 `hero-chain > li` ×4 | li全体を1句として1→4の順 | 先頭200ms / +120ms | 各500ms | 12px→0 | 同上 | | PA-T3 `h2.section-title` | h2全体。交差時に各1回 | 0ms / staggerなし | 400ms | 8px→0 | 同上 | - トークン：`--motion-duration-hero: 600ms`、`--motion-duration-group: 500ms`、`--motion-duration-section: 400ms`、`--motion-stagger-word: 80ms`、`--motion-stagger-chain: 120ms`、`--motion-delay-chain: 200ms`、`--motion-distance-hero: 12px`、`--motion-distance-group: 12px`、`--motion-distance-section: 8px`、`--motion-easing-out: cubic-bezier(.22, 1, .36, 1)`。 - 全て1回再生・`fill-mode: both`。ヒーローの最後の句は1060msで完了。変更はtransform / opacityのみで、色・拡大・影・ループは不使用。 - PA-T3は `IntersectionObserver` の `threshold: 0.2`、`rootMargin: "0px 0px -10% 0px"`。発火後にunobserve。 - 観測成功時のみhtmlへ `motion-ready`、対象へ `data-motion-state="pending"` を付与。JavaScript無効・Observer失敗時・`prefers-reduced-motion: reduce` は即時最終表示。 - h1は視覚用2語を `aria-hidden="true"` にし、sr-onlyの全文で1回だけ読み上げ。リード文、CTA、カード、Philosophy
- 差分: +538 / -2 行 (前の版: .division/history/design/2026-12-27T17-00-20-397Z/)
