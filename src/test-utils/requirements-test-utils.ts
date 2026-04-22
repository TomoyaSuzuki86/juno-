import type { Requirement, RequirementCategory } from "../requirements";

type RequirementStore = {
  insertMany: (items: Requirement[]) => void;
  removeByCategory: (category: RequirementCategory) => void;
  findByCategoryAndTitle: (category: RequirementCategory, title: string) => Requirement | undefined;
  listByCategory: (category: RequirementCategory) => Requirement[];
};

export function createRequirementStore(): RequirementStore {
  const data: Requirement[] = [];

  return {
    insertMany(items) {
      data.push(...items);
    },
    removeByCategory(category) {
      const filtered = data.filter((item) => item.category !== category);
      data.splice(0, data.length, ...filtered);
    },
    findByCategoryAndTitle(category, title) {
      return data.find((item) => item.category === category && item.title === title);
    },
    listByCategory(category) {
      return data.filter((item) => item.category === category);
    },
  };
}

export function selectRequirementsByCategory(
  requirements: Requirement[],
  category: RequirementCategory,
): Requirement[] {
  return requirements.filter((item) => item.category === category);
}

export function expectRequirementShape(requirement: Requirement | undefined, expectedTags: string[]): void {
  if (!requirement) {
    throw new Error("要件が見つかりません");
  }

  if (requirement.tags.length === 0) {
    throw new Error("タグが設定されていません");
  }

  for (const tag of expectedTags) {
    if (!requirement.tags.includes(tag)) {
      throw new Error(`必要なタグ ${tag} が不足しています`);
    }
  }
}
