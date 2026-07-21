export type ProjectType = "new_home" | "remodel" | "addition" | "commercial";
export type FinishLevel = "standard" | "premium" | "luxury";

export const BASE: Record<ProjectType, number> = {
  new_home: 150,
  remodel: 95,
  addition: 135,
  commercial: 120,
};

export const MULT: Record<FinishLevel, number> = {
  standard: 1,
  premium: 1.4,
  luxury: 1.9,
};

export const FINISHES: { key: FinishLevel; label: string }[] = [
  { key: "standard", label: "Standard" },
  { key: "premium", label: "Premium" },
  { key: "luxury", label: "Luxury" },
];

export function money(n: number) {
  return "$" + (Math.round(n / 1000) * 1000).toLocaleString("en-US");
}

export function estimateRange(type: ProjectType, sqft: number, finish: FinishLevel) {
  const per = BASE[type] * MULT[finish];
  const sq = Math.max(200, sqft);
  return `${money(per * sq * 0.9)} – ${money(per * sq * 1.18)}`;
}
