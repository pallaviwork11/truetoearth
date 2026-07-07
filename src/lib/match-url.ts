// ============================================================================
// URL <-> MatchState encoding for the clothing two-step flow.
//   ?p=materialPioneer:3,fairLabour:2,_priceLow:1
// Only non-zero weights are serialized to keep URLs short and shareable.
// ============================================================================

import {
  allDimensions,
  makeEmptyMatch,
  type MatchConfig,
  type MatchState,
  type MatchWeight,
} from "./brand-match";

export function encodeMatch(m: MatchState): string {
  return Object.entries(m)
    .filter(([, v]) => (v ?? 0) > 0)
    .map(([k, v]) => `${k}:${v}`)
    .join(",");
}

export function decodeMatch<B extends { priceBand: any }>(
  s: string | undefined | null,
  cfg: MatchConfig<B>,
): MatchState {
  const base = makeEmptyMatch(cfg);
  if (!s) return base;
  const allowedKeys = new Set(allDimensions(cfg).map((d) => d.key));
  for (const part of s.split(",")) {
    const [k, v] = part.split(":");
    const n = Number(v);
    if (allowedKeys.has(k) && Number.isFinite(n) && n >= 0 && n <= 3) {
      base[k] = n as MatchWeight;
    }
  }
  return base;
}
