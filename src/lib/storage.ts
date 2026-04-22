import type { WeightRecord, WeightRecordInput } from "../types";

const STORAGE_KEY = "juno-weight-records";

function sortByMeasuredAt(records: WeightRecord[]): WeightRecord[] {
  return [...records].sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
}

function createRecord(input: WeightRecordInput): WeightRecord {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    hamsterName: "ジュノ",
    measuredAt: input.measuredAt,
    weightGram: input.weightGram,
    memo: input.memo,
    createdAt: now,
    updatedAt: now,
  };
}

export async function listWeightRecords(): Promise<WeightRecord[]> {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const parsed = raw ? (JSON.parse(raw) as WeightRecord[]) : [];
  return sortByMeasuredAt(parsed);
}

export async function saveWeightRecord(input: WeightRecordInput): Promise<WeightRecord> {
  const current = await listWeightRecords();
  const next = createRecord(input);
  const updated = sortByMeasuredAt([next, ...current]);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return next;
}

export function clearWeightRecords(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
