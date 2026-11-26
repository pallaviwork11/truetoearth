import { describe, expect, it } from "vitest";
import { GROUPS, evaluate } from "@/data/guide-rules";
import { evaluateSubmissions } from "@/data/submissions";
import { changeChoice, defaultSearch, questions, toAnswers, visibleQuestions } from "./guide";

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
  it("hides both France-only questions without clearing their stored answers", () => {
    const market = questions.find(q => q.k === "markets");
    if (!market) throw new Error("Missing markets question");
    const selected = { ...defaultSearch, score: true, uff: true, units: "lt" };
    const hidden = changeChoice(selected, market, "FR");
    expect(visibleQuestions(hidden).some(q => q.k === "units")).toBe(false);
    expect(visibleQuestions(hidden).some(q => q.showIf === "FR")).toBe(false);
    expect(hidden.score).toBe(true);
    expect(hidden.uff).toBe(true);
    expect(hidden.units).toBe("lt");
    expect(visibleQuestions(changeChoice(hidden, market, "FR")).filter(q => q.showIf === "FR")).toHaveLength(2);
  });
  it("toggles the two French flags from their shared flags question", () => {
    const frenchFlags = questions.find(q => q.k === "flags" && q.showIf === "FR");
    if (!frenchFlags) throw new Error("Missing France flags question");
    const result = changeChoice(changeChoice(defaultSearch, frenchFlags, "uff"), frenchFlags, "score");
    expect(result.uff).toBe(true);
    expect(result.score).toBe(true);
    expect(evaluate(toAnswers(result)).find(l => l.id === "fr_uff")?.applies).toBe(true);
    expect(evaluate(toAnswers(result)).find(l => l.id === "fr_score")?.status).toBe("now");
    expect(evaluate(toAnswers({ ...result, markets: ["DE"] })).find(l => l.id === "fr_uff")?.applies).toBe(false);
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
  const base = { ...defaultSearch, markets: ["FR"], products: ["clothing"], role: "brand_b2c", emp: 2, turn: 2 };
  const subs = (o: object) => evaluateSubmissions(toAnswers({ ...base, ...o } as typeof defaultSearch));
  const laws = (o: object) => evaluate(toAnswers({ ...base, ...o } as typeof defaultSearch));
  it("defaults show Refashion, packaging, score (Voluntary), SCIP, Ecolabel (Voluntary), no accidents", () => {
    const s = subs({});
    expect(s.map(x => x.title)).toEqual(["Declare last year's volumes to Refashion", "Join a packaging scheme and declare your packaging", "Declare your environmental cost score", "Notify ECHA's SCIP database", "Apply for the EU Ecolabel"]);
    expect(s.filter(x => x.freq === "Voluntary")).toHaveLength(2);
  });
  it("Germany + 1,001-5,000 staff: LkSG only with German seat or branch", () => {
    expect(laws({ markets: ["FR", "DE"], emp: 5 }).find(l => l.id === "de_lksg")?.why).toMatch(/seat or a branch in Germany/);
  });
  it("Belgium adds the packaging flag; otherwise empty", () => {
    expect(laws({ markets: ["FR", "BE"] }).find(l => l.id === "nat_pack")?.flag).toMatch(/^Belgium/);
    expect(laws({}).find(l => l.id === "nat_pack")?.flag ?? "").toBe("");
  });
  it("last group is Not adopted", () => { expect(GROUPS[4]?.[1]).toBe("Not adopted"); });
});
