import { describe, expect, it } from "vitest";
import { DEADLINE_TEXT, evaluate } from "@/data/guide-rules";
import { changeChoice, defaultSearch, nextDeadlines, questions, toAnswers } from "./guide";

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
  it("provides the supplied sentence for each upcoming default deadline", () => {
    const laws = evaluate(toAnswers(defaultSearch));
    const deadlines = nextDeadlines(laws, Date.UTC(2026, 10, 25));
    for (const deadline of deadlines) {
      expect(DEADLINE_TEXT[`${deadline.law.id}|${deadline.label}`]).toBeTruthy();
    }
    expect(DEADLINE_TEXT["reach|PFHxA, other textiles"]).toBe("PFHxA limits extend to home and other consumer textiles, leather and furs.");
  });
});

describe("Guide future deadlines", () => {
  const laws = evaluate(toAnswers(defaultSearch));
  it("uses only the nearest three future now/coming dates, excluding narrow laws and national-law labels", () => {
    const result = nextDeadlines(laws, Date.UTC(2026, 10, 25));
    expect(result.map(d => [d.law.id, d.value, d.days])).toEqual([
      ["reach", "10 Oct 2027", 319], ["flr", "14 Dec 2027", 384], ["eu_epr", "17 Apr 2028", 509],
    ]);
  });
  it("changes deadlines as today changes", () => {
    expect(nextDeadlines(laws, Date.UTC(2027, 9, 10))[0]?.law.id).toBe("flr");
  });
});