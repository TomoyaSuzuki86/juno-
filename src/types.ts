export type WeightRecord = {
  id: string;
  hamsterName: string;
  measuredAt: string;
  weightGram: number;
  memo: string;
  createdAt: string;
  updatedAt: string;
};

export type WeightRecordInput = {
  measuredAt: string;
  weightGram: number;
  memo: string;
};
