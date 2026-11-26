import { DEFAULT_ANSWERS, QUESTIONS, type Answers, type ResolvedLaw } from "@/data/guide-rules";

export interface GuideQuestion { k: keyof Answers | "flags"; t: string; s?: string; single?: boolean; showIf?: "FR"; notes?: string[]; o: [string | number, string][] }
export const questions = QUESTIONS as GuideQuestion[];
export function visibleQuestions(s: GuideSearch) {
  return questions.filter(q => q.showIf !== "FR" || s.markets.includes("FR"));
}
export interface GuideSearch {
  role: string; base: string; markets: string[]; products: string[]; emp: number; turn: number; units: string;
  online: boolean; ship: boolean; score: boolean; uff: boolean;
}
export const defaultSearch: GuideSearch = { ...DEFAULT_ANSWERS, markets: [...DEFAULT_ANSWERS.markets], products: [...DEFAULT_ANSWERS.products] };
function parseSearch(raw: Record<string, unknown>): GuideSearch {
  const string = (key: "role" | "base" | "units") => typeof raw[key] === "string" ? raw[key] : defaultSearch[key];
  const number = (key: "emp" | "turn") => typeof raw[key] === "number" && Number.isFinite(raw[key]) ? raw[key] : defaultSearch[key];
  const boolean = (key: "online" | "ship" | "score" | "uff") => typeof raw[key] === "boolean" ? raw[key] : defaultSearch[key];
  const array = (key: "markets" | "products") => Array.isArray(raw[key]) ? raw[key].filter((v): v is string => typeof v === "string") : [...defaultSearch[key]];
  return { role: string("role"), base: string("base"), units: string("units"), emp: number("emp"), turn: number("turn"), markets: array("markets"), products: array("products"), online: boolean("online"), ship: boolean("ship"), score: boolean("score"), uff: boolean("uff") };
}
export const validateGuideSearch = {
  types: { input: {} as Partial<GuideSearch>, output: {} as GuideSearch },
  parse: parseSearch,
};
export function toAnswers(s: GuideSearch): Answers {
  return { ...s, role: s.role === "brand_b2b" || s.role === "retailer" || s.role === "marketplace" ? s.role : "brand_b2c",
    base: s.base === "EU" || s.base === "NONEU" ? s.base : "FR", units: s.units === "lt" ? "lt" : "ge",
    emp: Math.max(0, Math.min(6, Math.floor(s.emp))), turn: Math.max(0, Math.min(5, Math.floor(s.turn))),
    markets: new Set(s.markets.filter(v => questions.find(q => q.k === "markets")?.o.some(([key]) => key === v))),
    products: new Set(s.products.filter(v => questions.find(q => q.k === "products")?.o.some(([key]) => key === v))) };
}
export function choiceLabel(key: GuideQuestion["k"], value: string | number) {
  return questions.find(q => q.k === key)?.o.find(([v]) => v === value)?.[1] ?? String(value);
}
export function changeChoice(s: GuideSearch, q: GuideQuestion, value: string | number): GuideSearch {
  if (q.k === "flags") {
    if (value === "online" || value === "ship" || value === "score" || value === "uff") return { ...s, [value]: !s[value] };
    return s;
  }
  if (q.k === "markets" || q.k === "products") {
    const v = String(value), selected = s[q.k];
    return { ...s, [q.k]: selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v] };
  }
  return { ...s, [q.k]: value };
}
export function isSelected(s: GuideSearch, q: GuideQuestion, value: string | number) {
  if (q.k === "flags") return value === "online" || value === "ship" || value === "score" || value === "uff" ? s[value] : false;
  if (q.k === "markets" || q.k === "products") return s[q.k].includes(String(value));
  return s[q.k] === value;
}
export function dateYears(value: string): number[] { return [...new Set((value.match(/\b20\d{2}\b/g) ?? []).map(Number))]; }
export function preciseDate(value: string): number | null {
  const match = /^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (20\d{2})$/.exec(value);
  if (!match) return null;
  const month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(match[2] ?? "");
  return Date.UTC(Number(match[3]), month, Number(match[1]));
}
export function nextDeadlines(laws: ResolvedLaw[], today: number) {
  const day = new Date(today); const midnight = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate());
  return laws.filter(l => l.applies && !l.narrow && (l.status === "now" || l.status === "coming"))
    .flatMap(law => law.dates.flatMap(([label, value]) => {
      const time = preciseDate(value);
      return time !== null && time > midnight && !/National laws|planned|Law published|approval runs/i.test(label)
        ? [{ law, label, value, time, days: Math.round((time - midnight) / 86400000) }] : [];
    })).sort((a, b) => a.time - b.time).slice(0, 3);
}