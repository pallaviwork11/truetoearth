// ============================================================================
// PERSONAL MATCH — generic, config-driven.
// ----------------------------------------------------------------------------
// A brand's match % is FIT FOR THIS USER — never a quality or ranking score.
// Each category (clothing, skincare) defines its own MatchConfig mapping
// user-facing dimensions to boolean fields on that category's Brand type,
// plus an optional "lower price preferred" dimension.
//
// TO ADD A NEW MATCH DIMENSION: append to that category's MATCH_CONFIG.
// A new brand with the right boolean fields participates automatically —
// no per-brand match tuning needed. Clay-compatible.
// ============================================================================

import type { PriceBand } from "./brand-filters";

/** 0 = ignore, 1 = nice, 2 = important, 3 = essential. */
export type MatchWeight = 0 | 1 | 2 | 3;
export const WEIGHT_LABELS: Record<MatchWeight, string> = {
  0: "Not important",
  1: "Nice",
  2: "Important",
  3: "Essential",
};

export interface MatchDimension<B> {
  key: string;
  label: string;
  /** Return 0..1 for how well this brand satisfies the dimension. */
  test: (brand: B) => number;
}

export interface MatchConfig<B> {
  dimensions: MatchDimension<B>[];
  /** If true, adds a "Lower price preferred" dimension derived from priceBand. */
  includePricePreference?: boolean;
}

export type MatchState = Record<string, MatchWeight>;

export const PRICE_DIM_KEY = "_priceLow";

function priceScore(p: PriceBand): number {
  if (p === "€") return 1;
  if (p === "€€") return 0.5;
  return 0;
}

export function allDimensions<B extends { priceBand: PriceBand }>(
  cfg: MatchConfig<B>,
): MatchDimension<B>[] {
  const dims = [...cfg.dimensions];
  if (cfg.includePricePreference) {
    dims.push({
      key: PRICE_DIM_KEY,
      label: "Lower price preferred",
      test: (b) => priceScore(b.priceBand),
    });
  }
  return dims;
}

export function makeEmptyMatch<B extends { priceBand: PriceBand }>(
  cfg: MatchConfig<B>,
): MatchState {
  const s: MatchState = {};
  for (const d of allDimensions(cfg)) s[d.key] = 0;
  return s;
}

export function totalWeight(state: MatchState): number {
  return Object.values(state).reduce<number>((a, b) => a + b, 0);
}

export interface MatchResult {
  /** 0..100 */
  score: number;
  /** Dimension labels the user weighted > 0 AND this brand satisfies. */
  topOn: string[];
}

export function scoreBrand<B extends { priceBand: PriceBand }>(
  brand: B,
  state: MatchState,
  cfg: MatchConfig<B>,
): MatchResult {
  const dims = allDimensions(cfg);
  let num = 0;
  let den = 0;
  const hits: { label: string; weight: number; value: number }[] = [];
  for (const d of dims) {
    const w = state[d.key] ?? 0;
    if (w <= 0) continue;
    const v = d.test(brand);
    num += w * v;
    den += w;
    if (v >= 0.99) hits.push({ label: d.label, weight: w, value: v });
  }
  const score = den > 0 ? Math.round((100 * num) / den) : 0;
  const topOn = hits
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 2)
    .map((h) => h.label);
  return { score, topOn };
}
