export type Category = "race" | "age" | "gender";
export type Scores = Record<string, number>;
export type AnalysisData = Record<Category, Scores>;

export const CATEGORIES: Category[] = ["race", "age", "gender"];

// highest score first
export const sortScores = (scores: Scores): [string, number][] =>
  Object.entries(scores).sort((a, b) => b[1] - a[1]);

// 0.9548613577 -> "95.49%"
export const toPercent = (value: number) => `${(value * 100).toFixed(2)}%`;

export const titleCase = (text: string) =>
  text.replace(/\b\w/g, (char) => char.toUpperCase());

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