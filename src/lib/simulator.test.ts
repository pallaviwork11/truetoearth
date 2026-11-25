import { describe, it, expect } from "vitest";
import data from "../data/simulator.json";
import { buildStops, depthKind, brandBand } from "../components/RawMaterialSimulator";

const t = (l: string) => data.types.find((x) => x.label_en === l)!;
const tsh = t("T-shirts & polos").stages.raw_materials.checkpoints;
const tStops = buildStops(tsh);
const labels = (pct: number) => tStops.find((s) => s.pct === pct)!.items.map((c) => c.label);

describe("simulator stops", () => {
  it("-40 lists Element then TEX, highest value first", () => expect(labels(40)).toEqual(["Element", "TEX"]));
  it("-41 has SKFK and Petit Bateau", () => expect(labels(41).sort()).toEqual(["Petit Bateau", "SKFK"]));
  it("-43 has Passenger only", () => expect(labels(43)).toEqual(["Passenger"]));
});

describe("bands use exact per-100 g values", () => {
  const box = t("Boxers & briefs (knitted)").stages.raw_materials.checkpoints;
  const find = (n: string) => box.find((c) => c.label === n)!;
  it("Paul Smith is within top 10%", () => expect(brandBand(box, find("Paul Smith"))).toBe(10));
  it("Bonobo is within top 25% only", () => expect(brandBand(box, find("Bonobo"))).toBe(25));
});

describe("clay image per stop", () => {
  const kind = (pct: number) => depthKind(tsh, tStops.find((s) => s.pct === pct)!);
  it("Top 25% stop gets the leaf", () => expect(kind(23)).toBe("leaf"));
  it("Top 10% stop gets the medal", () => expect(kind(34)).toBe("medal"));
  it("deepest stop gets the star", () => expect(kind(62)).toBe("star"));
});
