import type { WeightRecord } from "../types";

type Props = {
  records: WeightRecord[];
};

function createPoints(records: WeightRecord[]): string {
  if (records.length <= 1) {
    return "24,96";
  }

  const chronological = [...records].reverse();
  const weights = chronological.map((record) => record.weightGram);
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const range = Math.max(maxWeight - minWeight, 1);

  return chronological
    .map((record, index) => {
      const x = 24 + (252 / (chronological.length - 1)) * index;
      const y = 96 - ((record.weightGram - minWeight) / range) * 64;
      return `${x},${y}`;
    })
    .join(" ");
}

export function WeightChart({ records }: Props) {
  if (records.length === 0) {
    return <p className="empty-card">まだ記録がありません。最初の体重を入力しましょう。</p>;
  }

  const latest = records[0];

  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">体重グラフ</p>
          <h2>推移をひと目で確認</h2>
        </div>
        <p className="latest-badge">最新 {latest.weightGram.toFixed(1)}g</p>
      </div>
      <svg viewBox="0 0 300 120" className="chart" role="img" aria-label="体重推移グラフ">
        <line x1="24" y1="96" x2="276" y2="96" className="chart-axis" />
        <polyline points={createPoints(records)} className="chart-line" />
      </svg>
      <ol className="chart-list">
        {records.slice(0, 7).map((record) => (
          <li key={record.id}>
            <span>{new Date(record.measuredAt).toLocaleDateString("ja-JP")}</span>
            <strong>{record.weightGram.toFixed(1)}g</strong>
          </li>
        ))}
      </ol>
    </section>
  );
}
