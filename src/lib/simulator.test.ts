import { describe, it, expect } from "vitest";
import data from "../data/simulator.json";
import { buildStops, depthKind, brandBand, stopValue } from "../components/RawMaterialSimulator";

const t = (l: string) => data.types.find((x) => x.label_en === l)!;
const tsh = t("T-shirts & polos").stages.raw_materials.checkpoints;
const tStops = buildStops(tsh);
const labels = (pct: number) => tStops.find((s) => s.pct === pct)!.items.map((c) => c.label);

describe("simulator stops", () => {
  it("-40 lists Element then TEX, highest value first", () => expect(labels(40)).toEqual(["Element", "TEX"]));
  it("-41 has SKFK and Petit Bateau", () => expect(labels(41).sort()).toEqual(["Petit Bateau", "SKFK"]));
  it("-43 has Passenger only", () => expect(labels(43)).toEqual(["Passenger"]));
});

describe("exact checkpoint values", () => {
  const checkpoints = t("Boxers & briefs (knitted)").stages.raw_materials.checkpoints;
  it("Boxers raw materials at −29% uses Tape à l'œil's exact 116.4", () => {
    const stop = buildStops(checkpoints).find((s) => s.pct === 29);
    if (!stop) throw new Error("Missing −29% checkpoint");
    expect(stopValue(stop)).toBe(116.4);
  });
  it("every nonzero stop uses a recorded checkpoint value", () => {
    for (const type of data.types) {
      for (const stage of Object.values(type.stages)) {
        for (const stop of buildStops(stage.checkpoints).filter((s) => s.pct > 0)) {
          expect(stop.items.map((c) => c.value_per_100g)).toContain(stopValue(stop));
        }
      }
    }
  });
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
