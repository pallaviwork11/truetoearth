import { describe, it, expect } from "vitest";
import { ALL, matchRows, summarize } from "./fashion-data";

describe("fashion dataset", () => {
  it("has 135,528 products and 187 brands", () => {
    expect(ALL.products).toBe(135528);
    expect(ALL.brands).toBe(187);
  });
  it("stage shares sum to 100", () => {
    const s = summarize(matchRows({ segment: "Denim", size: "All sizes", category: "All product categories" }));
    expect(s.rawShare + s.finShare + s.otherShare).toBeCloseTo(100);
  });
});
