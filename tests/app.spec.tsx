import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "../src/App";

describe("ジュノ体重管理アプリの最小動作", () => {
  it("ジュノの名前と最新体重カードを表示する", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "ジュノの体重ノート" })).toBeInTheDocument();
    expect(screen.getByText("最新体重")).toBeInTheDocument();
  });

  it("体重を記録すると一覧とグラフに反映される", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText("体重(g)"), "42.5");
    await user.type(screen.getByLabelText("メモ"), "よく食べた");
    await user.click(screen.getByRole("button", { name: "記録する" }));

    await waitFor(() => {
      expect(screen.getAllByText("42.5g")[0]).toBeInTheDocument();
    });

    expect(screen.getByText("よく食べた")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "体重推移グラフ" })).toBeInTheDocument();
  });

  it("不正な体重は保存せずエラーを表示する", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText("体重(g)"), "0");
    await user.click(screen.getByRole("button", { name: "記録する" }));

    expect(screen.getByText("体重は0より大きい数値で入力してください。")).toBeInTheDocument();
    expect(screen.getByText("一覧はまだ空です。今日の体重を1件登録するとここに表示されます。")).toBeInTheDocument();
  });
});
