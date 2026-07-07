// ============================================================================
// BRAND-BASED FILTERING — generic, config-driven.
// ----------------------------------------------------------------------------
// One helper set used by both /clothing and /skincare. Each category defines
// its own FilterConfig (see src/data/clothing.ts and src/data/skincare.ts).
//
// TO ADD A NEW FILTER FACET to a category:
//   1. Add the field to that category's Brand type.
//   2. Add an entry under `arrayFacets` (multi-select) or `boolFacets`
//      (value chip) in that category's FILTER_CONFIG.
// Options for array facets are DERIVED from the brand data — a new value
// on any brand automatically appears as a filter option.
// ============================================================================

export type PriceBand = "€" | "€€" | "€€€";
export const PRICE_BANDS: PriceBand[] = ["€", "€€", "€€€"];

export interface FilterConfig<B> {
  arrayFacets: { key: keyof B & string; label: string }[];
  boolFacets: { key: keyof B & string; label: string; icon: string }[];
}

export interface BrandFilterState {
  price: string[];
  arrays: Record<string, string[]>;
  bools: Record<string, boolean>;
}

export function makeEmpty<B>(cfg: FilterConfig<B>): BrandFilterState {
  return {
    price: [],
    arrays: Object.fromEntries(cfg.arrayFacets.map((f) => [f.key, [] as string[]])),
    bools: Object.fromEntries(cfg.boolFacets.map((f) => [f.key, false])),
  };
}

export function deriveArrayOptions<B>(brands: B[], key: keyof B & string): string[] {
  const s = new Set<string>();
  for (const b of brands) {
    const v = (b as any)[key];
    if (Array.isArray(v)) for (const x of v) s.add(String(x));
  }
  return [...s].sort((a, b) => a.localeCompare(b));
}

export function matchesBrand<B extends { priceBand: PriceBand }>(
  b: B,
  f: BrandFilterState,
  cfg: FilterConfig<B>,
  ignore?: string,
): boolean {
  if (ignore !== "price" && f.price.length && !f.price.includes(b.priceBand))
    return false;
  for (const facet of cfg.arrayFacets) {
    if (ignore === facet.key) continue;
    const sel = f.arrays[facet.key] ?? [];
    if (sel.length) {
      const v = ((b as any)[facet.key] as string[]) ?? [];
      if (!sel.some((x) => v.includes(x))) return false;
    }
  }
  for (const facet of cfg.boolFacets) {
    if (f.bools[facet.key] && !(b as any)[facet.key]) return false;
  }
  return true;
}

export function countActive(f: BrandFilterState): number {
  let n = f.price.length;
  for (const k of Object.keys(f.arrays)) n += f.arrays[k].length;
  for (const k of Object.keys(f.bools)) if (f.bools[k]) n += 1;
  return n;
}
