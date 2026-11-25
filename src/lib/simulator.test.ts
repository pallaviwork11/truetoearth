import { describe, it, expect } from "vitest";
import data from "../data/simulator.json";
import { buildStops, depthKind } from "../components/RawMaterialSimulator";

const tshirt = data.types.find((t) => t.label_en === "T-shirts & polos")!;
const cps = tshirt.stages.raw_materials.checkpoints;
const stops = buildStops(cps);
const kind = (pct: number) => depthKind(cps, stops.find((s) => s.pct === pct)!);

describe("simulator image by depth", () => {
  it("Top 25% gets the leaf", () => expect(kind(23)).toBe("leaf"));
  it("Top 10% gets the plain medal", () => expect(kind(34)).toBe("medal"));
  it("brands past Top 10% get the plain medal", () => expect(kind(40)).toBe("medal"));
  it("only the deepest stop gets the star", () => expect(kind(62)).toBe("star"));
});
