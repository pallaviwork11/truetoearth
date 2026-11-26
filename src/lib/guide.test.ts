import { describe, expect, it } from "vitest";
import { GROUPS, evaluate } from "@/data/guide-rules";
import { evaluateSubmissions } from "@/data/submissions";
import { changeChoice, defaultSearch, questions, toAnswers } from "./guide";

describe("Sustainability guide answers", () => {
  it("allows several markets and toggles a selected market off", () => {
    const q = questions.find(q => q.k === "markets");
    if (!q) throw new Error("Missing markets question");
    const added = changeChoice(defaultSearch, q, "DE");
    expect(added.markets).toEqual(["FR", "DE"]);
    expect(changeChoice(added, q, "FR").markets).toEqual(["DE"]);
  });
  it("changes a single role without keeping the previous choice", () => {
    const q = questions.find(q => q.k === "role");
    if (!q) throw new Error("Missing role question");
    expect(changeChoice(defaultSearch, q, "retailer").role).toBe("retailer");
  });
  it("toggles flags independently", () => {
    const q = questions.find(q => q.k === "flags");
    if (!q) throw new Error("Missing flags question");
    const result = changeChoice(defaultSearch, q, "score");
    expect(result.score).toBe(true);
    expect(result.online).toBe(true);
  });
  it("uses the supplied environmental score condition", () => {
    expect(evaluate(toAnswers(defaultSearch)).find(l => l.id === "fr_score")?.status).toBe("voluntary");
    expect(evaluate(toAnswers({ ...defaultSearch, score: true })).find(l => l.id === "fr_score")?.status).toBe("now");
  });
  it("renders the expanded Digital Product Passport content and all three sources", () => {
    const passport = evaluate(toAnswers(defaultSearch)).find(l => l.id === "dpp");
    expect(passport?.todo).toHaveLength(3);
    expect(passport?.dates).toHaveLength(3);
    expect(passport?.src.map(([label]) => label)).toEqual([
      "ESPR on EUR-Lex", "Working plan COM(2025)187", "Commission DPP page",
    ]);
  });
});

describe("What you must submit", () => {
  const base = { ...defaultSearch, markets: ["FR"], products: ["clothing"], role: "brand_b2c", emp: 2 };
  const ids = (o: object) => evaluateSubmissions(toAnswers({ ...base, ...o } as typeof defaultSearch)).map(s => s.id);
  it("France clothing B2C 50-249 shows 3 cards", () => { expect(ids({})).toHaveLength(3); });
  it("adds 3 Dutch, 4 German, 0 Belgian", () => {
    expect(ids({ markets: ["FR", "NL"] })).toHaveLength(6);
    expect(evaluateSubmissions(toAnswers({ ...base, markets: ["FR", "DE"] } as typeof defaultSearch)).filter(s => s.country === "Germany")).toHaveLength(4);
    expect(evaluateSubmissions(toAnswers({ ...base, markets: ["FR", "BE"] } as typeof defaultSearch)).filter(s => s.country === "Belgium")).toHaveLength(0);
  });
  it("B2B drops Refashion", () => { expect(ids({ role: "brand_b2b", markets: ["FR", "DE"] })).not.toContain("fr_refashion"); });
  it("last group is Not adopted", () => { expect(GROUPS[4]?.[1]).toBe("Not adopted"); });
});
