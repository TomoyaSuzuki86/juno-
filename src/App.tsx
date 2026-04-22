import { FormEvent, useEffect, useState } from "react";
import { saveWeightRecord, listWeightRecords } from "./lib/storage";
import type { WeightRecord } from "./types";
import { WeightChart } from "./components/WeightChart";

type FormState = {
  measuredAt: string;
  weightGram: string;
  memo: string;
};

function todayValue(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 10);
}

function createInitialState(): FormState {
  return {
    measuredAt: todayValue(),
    weightGram: "",
    memo: "",
  };
}

function formatDifference(records: WeightRecord[]): string {
  if (records.length < 2) {
    return "比較データなし";
  }

  const diff = records[0].weightGram - records[1].weightGram;
  const sign = diff > 0 ? "+" : "";
  return `${sign}${diff.toFixed(1)}g`;
}

export default function App() {
  const [form, setForm] = useState<FormState>(createInitialState);
  const [records, setRecords] = useState<WeightRecord[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void listWeightRecords().then(setRecords);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.measuredAt || !form.weightGram) {
      setError("日付と体重は必須です。");
      return;
    }

    const weight = Number(form.weightGram);
    if (Number.isNaN(weight) || weight <= 0) {
      setError("体重は0より大きい数値で入力してください。");
      return;
    }

    setSaving(true);
    setError("");

    await saveWeightRecord({
      measuredAt: new Date(`${form.measuredAt}T09:00:00+09:00`).toISOString(),
      weightGram: weight,
      memo: form.memo,
    });

    const nextRecords = await listWeightRecords();
    setRecords(nextRecords);
    setForm(createInitialState());
    setSaving(false);
  }

  const latest = records[0];

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">JUNO WEIGHT NOTE</p>
          <h1>ジュノの体重ノート</h1>
          <p className="hero-copy">片手で記録して、すぐに推移を見返せるミニマムPWAです。</p>
        </div>
        <div className="hero-panel">
          <p className="hero-label">最新体重</p>
          <strong>{latest ? `${latest.weightGram.toFixed(1)}g` : "--.-g"}</strong>
          <span>{latest ? `前回差分 ${formatDifference(records)}` : "まだ記録がありません"}</span>
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">入力</p>
            <h2>今日の体重を記録</h2>
          </div>
          <p className="latest-badge">ジュノ専用</p>
        </div>

        <form className="record-form" onSubmit={handleSubmit}>
          <label>
            日付
            <input
              aria-label="日付"
              type="date"
              value={form.measuredAt}
              onChange={(event) => setForm((current) => ({ ...current, measuredAt: event.target.value }))}
            />
          </label>

          <label>
            体重(g)
            <input
              aria-label="体重(g)"
              type="number"
              inputMode="decimal"
              step="0.1"
              placeholder="42.5"
              value={form.weightGram}
              onChange={(event) => setForm((current) => ({ ...current, weightGram: event.target.value }))}
            />
          </label>

          <label>
            メモ
            <textarea
              aria-label="メモ"
              rows={3}
              placeholder="元気、食欲あり"
              value={form.memo}
              onChange={(event) => setForm((current) => ({ ...current, memo: event.target.value }))}
            />
          </label>

          {error ? <p className="error-message">{error}</p> : null}

          <button type="submit" disabled={saving}>
            {saving ? "保存中..." : "記録する"}
          </button>
        </form>
      </section>

      <WeightChart records={records} />

      <section className="card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">履歴</p>
            <h2>最近の記録</h2>
          </div>
          <p className="latest-badge">{records.length}件</p>
        </div>

        {records.length === 0 ? (
          <p className="empty-card">一覧はまだ空です。今日の体重を1件登録するとここに表示されます。</p>
        ) : (
          <ul className="record-list">
            {records.map((record) => (
              <li key={record.id}>
                <div>
                  <strong>{record.weightGram.toFixed(1)}g</strong>
                  <span>{new Date(record.measuredAt).toLocaleDateString("ja-JP")}</span>
                </div>
                <p>{record.memo || "メモなし"}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
