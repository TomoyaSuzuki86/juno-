import { beforeEach, describe, expect, it, onTestFinished } from "vitest";
import { requirementsCatalog } from "../src/requirements";
import {
  createRequirementStore,
  expectRequirementShape,
  selectRequirementsByCategory,
} from "../src/test-utils/requirements-test-utils";

describe("ジュノ体重管理アプリの要件", () => {
  describe("基本方針", () => {
    const category = "基本方針" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("ジュノ専用の体重管理アプリとして開始し、初期表示で名前『ジュノ』が明確に分かる", () => {
      const requirement = store.findByCategoryAndTitle(category, "ジュノ専用の体重管理アプリとして開始し、初期表示で名前『ジュノ』が明確に分かる");

      expectRequirementShape(requirement, ["branding", "initial-view", "juno"]);
      expect(requirement?.priority).toBe("must");
    });

    it("アプリはスマホ利用を前提にしたPWAとして動作し、ホーム画面に追加できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "アプリはスマホ利用を前提にしたPWAとして動作し、ホーム画面に追加できる");

      expectRequirementShape(requirement, ["pwa", "mobile", "install"]);
      expect(requirement?.priority).toBe("must");
    });

    it("Firebase Hostingにデプロイできる構成になっている", () => {
      const requirement = store.findByCategoryAndTitle(category, "Firebase Hostingにデプロイできる構成になっている");

      expectRequirementShape(requirement, ["firebase-hosting", "deployment"]);
      expect(requirement?.priority).toBe("must");
    });

    it("体重データはFirebaseのDBに保存し、アプリ再読込後も保持される", () => {
      const requirement = store.findByCategoryAndTitle(category, "体重データはFirebaseのDBに保存し、アプリ再読込後も保持される");

      expectRequirementShape(requirement, ["firebase-db", "persistence", "weight-records"]);
      expect(requirement?.priority).toBe("must");
    });

    it("開発はTDDで進められるよう、要件をテストで先に表現できる構成になっている", () => {
      const requirement = store.findByCategoryAndTitle(category, "開発はTDDで進められるよう、要件をテストで先に表現できる構成になっている");

      expectRequirementShape(requirement, ["tdd", "test-first", "architecture"]);
      expect(requirement?.priority).toBe("must");
    });
  });

  describe("体重記録の入力", () => {
    const category = "体重記録の入力" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("体重記録フォームには日付、体重、メモを入力できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "体重記録フォームには日付、体重、メモを入力できる");

      expectRequirementShape(requirement, ["form", "date", "weight", "memo"]);
      expect(requirement?.priority).toBe("must");
    });

    it("日付入力欄の初期値には当日の日付が入る", () => {
      const requirement = store.findByCategoryAndTitle(category, "日付入力欄の初期値には当日の日付が入る");

      expectRequirementShape(requirement, ["form", "date", "default-value", "today"]);
      expect(requirement?.priority).toBe("must");
    });

    it("体重はグラム単位で入力でき、小数も扱える", () => {
      const requirement = store.findByCategoryAndTitle(category, "体重はグラム単位で入力でき、小数も扱える");

      expectRequirementShape(requirement, ["form", "weight", "grams", "decimal"]);
      expect(requirement?.priority).toBe("must");
    });

    it("スマホで片手操作しやすい入力UIになっている", () => {
      const requirement = store.findByCategoryAndTitle(category, "スマホで片手操作しやすい入力UIになっている");

      expectRequirementShape(requirement, ["mobile", "usability", "input-ui"]);
      expect(requirement?.priority).toBe("should");
    });

    it("保存操作が少なく、記録完了まで迷わず進める", () => {
      const requirement = store.findByCategoryAndTitle(category, "保存操作が少なく、記録完了まで迷わず進める");

      expectRequirementShape(requirement, ["ux", "input-flow", "simple"]);
      expect(requirement?.priority).toBe("should");
    });

    it("同じ日に複数回の体重記録を登録できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "同じ日に複数回の体重記録を登録できる");

      expectRequirementShape(requirement, ["duplicate-date", "multiple-records", "time-series"]);
      expect(requirement?.priority).toBe("must");
    });

    it("入力値が不足している場合は日本語で分かりやすくエラー表示される", () => {
      const requirement = store.findByCategoryAndTitle(category, "入力値が不足している場合は日本語で分かりやすくエラー表示される");

      expectRequirementShape(requirement, ["validation", "error", "japanese"]);
      expect(requirement?.priority).toBe("must");
    });

    it("体重が不正な値のときは保存されず、修正方法が分かる", () => {
      const beforeState = store.listByCategory(category);

      const requirement = store.findByCategoryAndTitle(category, "体重が不正な値のときは保存されず、修正方法が分かる");

      expectRequirementShape(requirement, ["validation", "weight", "error", "invariant"]);
      expect(requirement?.priority).toBe("must");
      expect(store.listByCategory(category)).toEqual(beforeState);
    });
  });

  describe("体重記録の保存と取得", () => {
    const category = "体重記録の保存と取得" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("保存した体重記録はFirebase DBへ登録される", () => {
      const requirement = store.findByCategoryAndTitle(category, "保存した体重記録はFirebase DBへ登録される");

      expectRequirementShape(requirement, ["firebase-db", "save", "state-change"]);
      expect(requirement?.priority).toBe("must");
    });

    it("保存完了後に最新データが一覧とグラフへ即時反映される", () => {
      const requirement = store.findByCategoryAndTitle(category, "保存完了後に最新データが一覧とグラフへ即時反映される");

      expectRequirementShape(requirement, ["save", "list", "graph", "reactivity"]);
      expect(requirement?.priority).toBe("must");
    });

    it("記録一覧は新しい日付時刻順で表示される", () => {
      const requirement = store.findByCategoryAndTitle(category, "記録一覧は新しい日付時刻順で表示される");

      expectRequirementShape(requirement, ["list", "sort", "date-time"]);
      expect(requirement?.priority).toBe("must");
    });

    it("最新の体重がホーム画面で大きく確認できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "最新の体重がホーム画面で大きく確認できる");

      expectRequirementShape(requirement, ["home", "latest-weight", "summary"]);
      expect(requirement?.priority).toBe("must");
    });

    it("前回記録との差分を確認できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "前回記録との差分を確認できる");

      expectRequirementShape(requirement, ["difference", "history", "comparison"]);
      expect(requirement?.priority).toBe("should");
    });

    it("記録が0件のときも空状態が分かりやすく表示される", () => {
      const requirement = store.findByCategoryAndTitle(category, "記録が0件のときも空状態が分かりやすく表示される");

      expectRequirementShape(requirement, ["empty-state", "list", "ui"]);
      expect(requirement?.priority).toBe("must");
    });
  });

  describe("体重記録の編集と削除", () => {
    const category = "体重記録の編集と削除" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("既存の体重記録を編集できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "既存の体重記録を編集できる");

      expectRequirementShape(requirement, ["edit", "record"]);
      expect(requirement?.priority).toBe("must");
    });

    it("体重記録を削除できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "体重記録を削除できる");

      expectRequirementShape(requirement, ["delete", "record"]);
      expect(requirement?.priority).toBe("must");
    });

    it("削除前に誤操作を防ぐ確認が表示される", () => {
      const requirement = store.findByCategoryAndTitle(category, "削除前に誤操作を防ぐ確認が表示される");

      expectRequirementShape(requirement, ["delete", "confirm", "safety"]);
      expect(requirement?.priority).toBe("must");
    });

    it("編集や削除の結果は一覧とグラフへ即時反映される", () => {
      const requirement = store.findByCategoryAndTitle(category, "編集や削除の結果は一覧とグラフへ即時反映される");

      expectRequirementShape(requirement, ["edit", "delete", "list", "graph", "reactivity"]);
      expect(requirement?.priority).toBe("must");
    });
  });

  describe("グラフ表示", () => {
    const category = "グラフ表示" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("体重推移を折れ線グラフで確認できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "体重推移を折れ線グラフで確認できる");

      expectRequirementShape(requirement, ["graph", "line-chart", "weight"]);
      expect(requirement?.priority).toBe("must");
    });

    it("グラフから日付ごとの体重値を読み取れる", () => {
      const requirement = store.findByCategoryAndTitle(category, "グラフから日付ごとの体重値を読み取れる");

      expectRequirementShape(requirement, ["graph", "tooltip", "date", "weight"]);
      expect(requirement?.priority).toBe("must");
    });

    it("記録件数が増えてもスマホで見やすい表示を保てる", () => {
      const requirement = store.findByCategoryAndTitle(category, "記録件数が増えてもスマホで見やすい表示を保てる");

      expectRequirementShape(requirement, ["graph", "mobile", "scalability", "ui"]);
      expect(requirement?.priority).toBe("should");
    });

    it("直近の推移が一目で分かる", () => {
      const requirement = store.findByCategoryAndTitle(category, "直近の推移が一目で分かる");

      expectRequirementShape(requirement, ["graph", "recent", "summary"]);
      expect(requirement?.priority).toBe("must");
    });

    it("記録が1件以下でもグラフ領域が破綻せず表示される", () => {
      const requirement = store.findByCategoryAndTitle(category, "記録が1件以下でもグラフ領域が破綻せず表示される");

      expectRequirementShape(requirement, ["graph", "edge-case", "ui"]);
      expect(requirement?.priority).toBe("must");
    });
  });

  describe("PWA体験", () => {
    const category = "PWA体験" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("アプリにマニフェストが設定され、スマホでホーム画面追加を案内できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "アプリにマニフェストが設定され、スマホでホーム画面追加を案内できる");

      expectRequirementShape(requirement, ["pwa", "manifest", "install"]);
      expect(requirement?.priority).toBe("must");
    });

    it("オフライン時でも最低限のシェル画面を表示できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "オフライン時でも最低限のシェル画面を表示できる");

      expectRequirementShape(requirement, ["pwa", "offline", "shell"]);
      expect(requirement?.priority).toBe("must");
    });

    it("再訪時にアプリらしい起動体験を提供できる", () => {
      const requirement = store.findByCategoryAndTitle(category, "再訪時にアプリらしい起動体験を提供できる");

      expectRequirementShape(requirement, ["pwa", "startup", "experience"]);
      expect(requirement?.priority).toBe("should");
    });
  });

  describe("品質と保守性", () => {
    const category = "品質と保守性" as const;
    const store = createRequirementStore();

    beforeEach(() => {
      const seededRequirements = selectRequirementsByCategory(requirementsCatalog, category);
      store.insertMany(seededRequirements);

      onTestFinished(() => {
        store.removeByCategory(category);
      });
    });

    it("主要なユースケースはレッド・グリーン・リファクタの流れで実装される", () => {
      const requirement = store.findByCategoryAndTitle(category, "主要なユースケースはレッド・グリーン・リファクタの流れで実装される");

      expectRequirementShape(requirement, ["tdd", "red-green-refactor", "workflow"]);
      expect(requirement?.priority).toBe("must");
    });

    it("要件変更時は最初に日本語のvitest.todoまたはテストケースが更新される", () => {
      const requirement = store.findByCategoryAndTitle(category, "要件変更時は最初に日本語のvitest.todoまたはテストケースが更新される");

      expectRequirementShape(requirement, ["process", "tests", "documentation"]);
      expect(requirement?.priority).toBe("must");
    });

    it("将来の複数ハムスター対応に拡張しやすいデータ構造と画面構成になっている", () => {
      const requirement = store.findByCategoryAndTitle(category, "将来の複数ハムスター対応に拡張しやすいデータ構造と画面構成になっている");

      expectRequirementShape(requirement, ["extensibility", "multi-hamster", "architecture"]);
      expect(requirement?.priority).toBe("should");
    });
  });
});
