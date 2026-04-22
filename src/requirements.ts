export type RequirementCategory =
  | "基本方針"
  | "体重記録の入力"
  | "体重記録の保存と取得"
  | "体重記録の編集と削除"
  | "グラフ表示"
  | "PWA体験"
  | "品質と保守性";

export type Requirement = {
  category: RequirementCategory;
  title: string;
  tags: string[];
  priority: "must" | "should";
};

export const requirementsCatalog: Requirement[] = [
  {
    category: "基本方針",
    title: "ジュノ専用の体重管理アプリとして開始し、初期表示で名前『ジュノ』が明確に分かる",
    tags: ["branding", "initial-view", "juno"],
    priority: "must",
  },
  {
    category: "基本方針",
    title: "アプリはスマホ利用を前提にしたPWAとして動作し、ホーム画面に追加できる",
    tags: ["pwa", "mobile", "install"],
    priority: "must",
  },
  {
    category: "基本方針",
    title: "Firebase Hostingにデプロイできる構成になっている",
    tags: ["firebase-hosting", "deployment"],
    priority: "must",
  },
  {
    category: "基本方針",
    title: "体重データはFirebaseのDBに保存し、アプリ再読込後も保持される",
    tags: ["firebase-db", "persistence", "weight-records"],
    priority: "must",
  },
  {
    category: "基本方針",
    title: "開発はTDDで進められるよう、要件をテストで先に表現できる構成になっている",
    tags: ["tdd", "test-first", "architecture"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "体重記録フォームには日付、体重、メモを入力できる",
    tags: ["form", "date", "weight", "memo"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "日付入力欄の初期値には当日の日付が入る",
    tags: ["form", "date", "default-value", "today"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "体重はグラム単位で入力でき、小数も扱える",
    tags: ["form", "weight", "grams", "decimal"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "スマホで片手操作しやすい入力UIになっている",
    tags: ["mobile", "usability", "input-ui"],
    priority: "should",
  },
  {
    category: "体重記録の入力",
    title: "保存操作が少なく、記録完了まで迷わず進める",
    tags: ["ux", "input-flow", "simple"],
    priority: "should",
  },
  {
    category: "体重記録の入力",
    title: "同じ日に複数回の体重記録を登録できる",
    tags: ["duplicate-date", "multiple-records", "time-series"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "入力値が不足している場合は日本語で分かりやすくエラー表示される",
    tags: ["validation", "error", "japanese"],
    priority: "must",
  },
  {
    category: "体重記録の入力",
    title: "体重が不正な値のときは保存されず、修正方法が分かる",
    tags: ["validation", "weight", "error", "invariant"],
    priority: "must",
  },
  {
    category: "体重記録の保存と取得",
    title: "保存した体重記録はFirebase DBへ登録される",
    tags: ["firebase-db", "save", "state-change"],
    priority: "must",
  },
  {
    category: "体重記録の保存と取得",
    title: "保存完了後に最新データが一覧とグラフへ即時反映される",
    tags: ["save", "list", "graph", "reactivity"],
    priority: "must",
  },
  {
    category: "体重記録の保存と取得",
    title: "記録一覧は新しい日付時刻順で表示される",
    tags: ["list", "sort", "date-time"],
    priority: "must",
  },
  {
    category: "体重記録の保存と取得",
    title: "最新の体重がホーム画面で大きく確認できる",
    tags: ["home", "latest-weight", "summary"],
    priority: "must",
  },
  {
    category: "体重記録の保存と取得",
    title: "前回記録との差分を確認できる",
    tags: ["difference", "history", "comparison"],
    priority: "should",
  },
  {
    category: "体重記録の保存と取得",
    title: "記録が0件のときも空状態が分かりやすく表示される",
    tags: ["empty-state", "list", "ui"],
    priority: "must",
  },
  {
    category: "体重記録の編集と削除",
    title: "既存の体重記録を編集できる",
    tags: ["edit", "record"],
    priority: "must",
  },
  {
    category: "体重記録の編集と削除",
    title: "体重記録を削除できる",
    tags: ["delete", "record"],
    priority: "must",
  },
  {
    category: "体重記録の編集と削除",
    title: "削除前に誤操作を防ぐ確認が表示される",
    tags: ["delete", "confirm", "safety"],
    priority: "must",
  },
  {
    category: "体重記録の編集と削除",
    title: "編集や削除の結果は一覧とグラフへ即時反映される",
    tags: ["edit", "delete", "list", "graph", "reactivity"],
    priority: "must",
  },
  {
    category: "グラフ表示",
    title: "体重推移を折れ線グラフで確認できる",
    tags: ["graph", "line-chart", "weight"],
    priority: "must",
  },
  {
    category: "グラフ表示",
    title: "グラフから日付ごとの体重値を読み取れる",
    tags: ["graph", "tooltip", "date", "weight"],
    priority: "must",
  },
  {
    category: "グラフ表示",
    title: "記録件数が増えてもスマホで見やすい表示を保てる",
    tags: ["graph", "mobile", "scalability", "ui"],
    priority: "should",
  },
  {
    category: "グラフ表示",
    title: "直近の推移が一目で分かる",
    tags: ["graph", "recent", "summary"],
    priority: "must",
  },
  {
    category: "グラフ表示",
    title: "記録が1件以下でもグラフ領域が破綻せず表示される",
    tags: ["graph", "edge-case", "ui"],
    priority: "must",
  },
  {
    category: "PWA体験",
    title: "アプリにマニフェストが設定され、スマホでホーム画面追加を案内できる",
    tags: ["pwa", "manifest", "install"],
    priority: "must",
  },
  {
    category: "PWA体験",
    title: "オフライン時でも最低限のシェル画面を表示できる",
    tags: ["pwa", "offline", "shell"],
    priority: "must",
  },
  {
    category: "PWA体験",
    title: "再訪時にアプリらしい起動体験を提供できる",
    tags: ["pwa", "startup", "experience"],
    priority: "should",
  },
  {
    category: "品質と保守性",
    title: "主要なユースケースはレッド・グリーン・リファクタの流れで実装される",
    tags: ["tdd", "red-green-refactor", "workflow"],
    priority: "must",
  },
  {
    category: "品質と保守性",
    title: "要件変更時は最初に日本語のvitest.todoまたはテストケースが更新される",
    tags: ["process", "tests", "documentation"],
    priority: "must",
  },
  {
    category: "品質と保守性",
    title: "将来の複数ハムスター対応に拡張しやすいデータ構造と画面構成になっている",
    tags: ["extensibility", "multi-hamster", "architecture"],
    priority: "should",
  },
];
