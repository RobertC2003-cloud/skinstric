export type Category = "race" | "age" | "gender";
export type Scores = Record<string, number>;
export type AnalysisData = Record<Category, Scores>;

export const CATEGORIES: Category[] = ["race", "age", "gender"];

// the example site calls gender "SEX"
export const CATEGORY_LABEL: Record<Category, string> = {
  race: "RACE",
  age: "AGE",
  gender: "SEX",
};

// highest score first
export const sortScores = (scores: Scores): [string, number][] =>
  Object.entries(scores).sort((a, b) => b[1] - a[1]);

// 0.5948 -> 59
export const toWholePercent = (value: number) => Math.round(value * 100);

const sentenceCase = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

// "middle eastern" -> "Middle eastern", "60-69" stays as is
export const rowLabel = (category: Category, value: string) =>
  category === "age" ? value : sentenceCase(value);

// sidebar shows sex in capitals ("FEMALE")
export const sidebarLabel = (category: Category, value: string) =>
  category === "gender" ? value.toUpperCase() : rowLabel(category, value);

export const loadAnalysis = (): AnalysisData | null => {
  try {
    const raw = sessionStorage.getItem("skinstric-analysis");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed.race || !parsed.age || !parsed.gender) return null;
    return parsed as AnalysisData;
  } catch {
    return null;
  }
};