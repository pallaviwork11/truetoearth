import { describe, it, expect } from "vitest";
import { ALL, matchRows, summarize } from "./fashion-data";

describe("fashion dataset", () => {
  it("has 135,509 products and 183 brands", () => {
    expect(ALL.products).toBe(135509);
    expect(ALL.brands).toBe(183);
  });
  it("General fashion counts distinct brand names: 110 brands, 95,922 products", () => {
    const s = summarize(matchRows({ segment: "General fashion", size: "All sizes", category: "All product categories" }));
    expect(s.brands).toBe(110);
    expect(s.products).toBe(95922);
  });
  it("stage shares sum to 100", () => {
    const s = summarize(matchRows({ segment: "Denim", size: "All sizes", category: "All product categories" }));
    expect(s.rawShare + s.finShare + s.otherShare).toBeCloseTo(100);
  });
});
