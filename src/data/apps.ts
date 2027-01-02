export interface AppLink {
  label: string;
  href: string;
}

export interface AppInfo {
  id: "palette" | "riddle" | "prompty" | "playhub" | "summaries" | "orchestra";
  name: string;
  tag: string;
  icon: { src: string; size: number };
  link: AppLink;
  /** 対象と便益は各アプリ紹介ページの記載から取る。記載のないアプリは空のままにする。 */
  audience?: string;
  benefit?: string;
  legal: AppLink[];
}

export const apps: AppInfo[] = [
  {
    id: "palette",
    name: "Palette",
    tag: "言葉でつくる、自分のミニアプリ",
    icon: { src: "/palette_icon.png", size: 288 },
    link: { label: "Paletteの詳細を見る", href: "/palette" },
    audience: "記録やリスト、タイマーを、ふだんの言葉で自分用に用意したい人",
    benefit:
      "頼んだ内容から小さなアプリをつくり、保存して、アプリどうしをつなげて使えます。",
    legal: [{ label: "プライバシーポリシー", href: "/palette/privacy" }],
  },
  {
    id: "riddle",
    name: "Riddle",
    tag: "クイズ✖️SNS",
    icon: { src: "/RiddleLogo.png", size: 500 },
    link: { label: "Riddleの詳細を見る", href: "/riddle" },
    audience: "通勤や休憩時間に、仲間と気軽に脳トレをしたい人",
    benefit: "難問とコミュニティの両方から刺激を受け、解いた瞬間を仲間と共有できます。",
    legal: [
      { label: "プライバシーポリシー", href: "/privacypolicy_riddle" },
      { label: "利用規約", href: "/termsofservice_riddle" },
      {
        label: "特定商取引法に基づく表記",
        href: "/specialcommercialtransactionlaw_riddle",
      },
    ],
  },
  {
    id: "prompty",
    name: "Prompty",
    tag: "Promptを生成・共有",
    icon: { src: "/Prompty/icon_removebg-preview.png", size: 500 },
    link: { label: "Promptyの詳細を見る", href: "/prompty" },
    audience: "生成AIへの指示で悩む時間を減らしたい個人やチーム",
    benefit: "AIに響くプロンプトを素早く作り、コミュニティでブラッシュアップできます。",
    legal: [
      { label: "プライバシーポリシー", href: "/privacypolicy_prompty" },
      { label: "利用規約", href: "/termsofservice_prompty" },
    ],
  },
  {
    id: "playhub",
    name: "PlayHub",
    tag: "AI × ゲームコミュニティ",
    icon: { src: "/playhub_icon.png", size: 225 },
    link: { label: "PlayHubの詳細を見る", href: "/playhub" },
    audience: "オリジナルゲームを制作・配信したい人、新しいゲームを探したい人",
    benefit: "ゲームを探して、つくって、シェアするまでを1つのアプリで完結できます。",
    legal: [
      { label: "プライバシーポリシー", href: "/privacypolicy_playhub" },
      { label: "利用規約", href: "/termsofservice_playhub" },
    ],
  },
  {
    id: "summaries",
    name: "Summaries",
    tag: "要約✖️SNS",
    icon: { src: "/SummariesLogo.png", size: 500 },
    link: {
      label: "Summariesの詳細を見る",
      href: "/summaries_app_description",
    },
    audience: "調査レポートや学習ノート、社内ナレッジを扱う人やチーム",
    benefit: "長文をAIが要約し、情報の本質を素早く把握して仲間と共有できます。",
    legal: [
      { label: "プライバシーポリシー", href: "/privacypolicy_summaries" },
    ],
  },
  {
    id: "orchestra",
    name: "Orchestra",
    tag: "エージェントアプリ",
    icon: { src: "/OrchestralLogo_192.png", size: 192 },
    link: {
      label: "Orchestraのサイトを開く",
      href: "https://division.he-ro.io/",
    },
    legal: [],
  },
];

export const getApp = (id: AppInfo["id"]): AppInfo =>
  apps.find((app) => app.id === id)!;
