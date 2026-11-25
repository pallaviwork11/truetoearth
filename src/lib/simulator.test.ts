import { describe, it, expect } from "vitest";
import data from "../data/simulator.json";
import { buildStops, depthKind, brandBand, stopValue } from "../components/RawMaterialSimulator";

const t = (l: string) => {
  const type = data.types.find((x) => x.label_en === l);
  if (!type) throw new Error(`Missing product type: ${l}`);
  return type;
};
const tsh = t("T-shirts & polos").stages.raw_materials.checkpoints;
const tStops = buildStops(tsh);
const labels = (pct: number) => {
  const stop = tStops.find((s) => s.pct === pct);
  if (!stop) throw new Error(`Missing stop: ${pct}`);
  return stop.items.map((c) => c.label);
};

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
  it("prefers the recorded level when −32% groups distinct brand values", () => {
    const stop = buildStops(checkpoints).find((s) => s.pct === 32);
    if (!stop) throw new Error("Missing −32% checkpoint");
    expect(stopValue(stop)).toBe(112.0);
    expect(stop.items.find((c) => c.label === "Bonobo")?.value_per_100g).toBe(112.1);
    expect(stop.items.find((c) => c.label === "Paul Smith")?.value_per_100g).toBe(111.7);
  });
});

describe("supplied brand segments", () => {
  it("keeps the corrected export's brand classifications", () => {
    const box = t("Boxers & briefs (knitted)");
    expect(box.stages.raw_materials.checkpoints.find((c) => c.label === "Tape à l'œil")?.segment).toBe("Kids fashion");
    expect(box.stages.finishing.checkpoints.find((c) => c.label === "FUSION")?.segment).toBe("Sportswear & outdoor");
    expect(box.stages.finishing.checkpoints.find((c) => c.label === "Smoon")?.segment).toBe("Underwear, lingerie & socks");
    expect(t("Jeans").stages.raw_materials.checkpoints.find((c) => c.label === "1083")?.segment).toBe("Denim");
    expect(box.stages.raw_materials.checkpoints.find((c) => c.label === "Bonobo")?.segment).toBe("General fashion");
  });
});

describe("bands use exact per-100 g values", () => {
  const box = t("Boxers & briefs (knitted)").stages.raw_materials.checkpoints;
  const find = (n: string) => {
    const checkpoint = box.find((c) => c.label === n);
    if (!checkpoint) throw new Error(`Missing brand: ${n}`);
    return checkpoint;
  };
  it("Paul Smith is within top 10%", () => expect(brandBand(box, find("Paul Smith"))).toBe(10));
  it("Bonobo is within top 25% only", () => expect(brandBand(box, find("Bonobo"))).toBe(25));
});

describe("clay image per stop", () => {
  const kind = (pct: number) => {
    const stop = tStops.find((s) => s.pct === pct);
    if (!stop) throw new Error(`Missing stop: ${pct}`);
    return depthKind(tsh, stop);
  };
  const desc = [...new Set(tsh.map((c) => c.reduction_pct))].sort((a, b) => b - a);
  it("second deepest stop gets the silver medal", () => expect(kind(desc[1]!)).toBe("silver"));
  it("third deepest stop gets the bronze medal", () => expect(kind(desc[2]!)).toBe("bronze"));
  it("fourth deepest stop gets the leaf", () => expect(kind(desc[3]!)).toBe("leaf"));
  it("deepest stop gets the star", () => expect(kind(62)).toBe("star"));
});
