// ============================================================================
// FILTER CONFIG — derives options from product data at runtime.
// ----------------------------------------------------------------------------
// TO ADD A NEW MULTI-SELECT FACET:
//   1. Add the field (as a string[]) to the Product type in data/footwear.ts
//   2. Populate it on your products.
//   3. Add an entry below in ARRAY_FACETS. That's it — the listing page reads
//      this config and builds the dropdown automatically.
//
// TO ADD A NEW BOOLEAN VALUE-TOGGLE FACET:
//   1. Add the boolean field to Product.
//   2. Add an entry to BOOLEAN_FACETS.
// ============================================================================

import type { Product } from "../data/footwear";

export type ArrayFacetKey = "materials" | "certifications" | "madeIn";
export type BooleanFacetKey =
  | "vegan"
  | "fairLabor"
  | "recycled"
  | "longLasting"
  | "euMade";

export const ARRAY_FACETS: {
  key: ArrayFacetKey;
  label: string;
  quickOption?: { label: string; test: (p: Product) => boolean };
}[] = [
  { key: "materials", label: "Materials" },
  { key: "certifications", label: "Certifications" },
  {
    key: "madeIn",
    label: "Made in",
    quickOption: { label: "Made in EU", test: (p) => p.euMade },
  },
];

export const BOOLEAN_FACETS: {
  key: BooleanFacetKey;
  icon: string;
  label: string;
}[] = [
  { key: "vegan", icon: "🐰", label: "Vegan" },
  { key: "fairLabor", icon: "🤝", label: "Fair labor" },
  { key: "recycled", icon: "♻️", label: "Recycled" },
  { key: "longLasting", icon: "⏳", label: "Long-lasting" },
];

export interface FilterState {
  price: string[];
  materials: string[];
  certifications: string[];
  madeIn: string[];
  euOnly: boolean;
  vegan: boolean;
  fairLabor: boolean;
  recycled: boolean;
  longLasting: boolean;
}

export const EMPTY_FILTERS: FilterState = {
  price: [],
  materials: [],
  certifications: [],
  madeIn: [],
  euOnly: false,
  vegan: false,
  fairLabor: false,
  recycled: false,
  longLasting: false,
};

// Derive unique sorted option values for an array facet from the product set.
export function deriveOptions(products: Product[], key: ArrayFacetKey): string[] {
  const set = new Set<string>();
  for (const p of products) for (const v of p[key]) set.add(v);
  return [...set].sort((a, b) => a.localeCompare(b));
}

// Predicate: does the product pass filters, IGNORING the given facet?
// Used to compute per-option counts and disabled state.
export function matches(
  p: Product,
  f: FilterState,
  ignore?: ArrayFacetKey | "price" | "euOnly",
): boolean {
  if (ignore !== "price" && f.price.length && !f.price.includes(p.priceBand))
    return false;
  if (
    ignore !== "materials" &&
    f.materials.length &&
    !f.materials.some((v) => p.materials.includes(v))
  )
    return false;
  if (
    ignore !== "certifications" &&
    f.certifications.length &&
    !f.certifications.some((v) => p.certifications.includes(v))
  )
    return false;
  if (
    ignore !== "madeIn" &&
    f.madeIn.length &&
    !f.madeIn.some((v) => p.madeIn.includes(v))
  )
    return false;
  if (ignore !== "euOnly" && f.euOnly && !p.euMade) return false;
  if (f.vegan && !p.vegan) return false;
  if (f.fairLabor && !p.fairLabor) return false;
  if (f.recycled && !p.recycled) return false;
  if (f.longLasting && !p.longLasting) return false;
  return true;
}

export function countActive(f: FilterState): number {
  return (
    f.price.length +
    f.materials.length +
    f.certifications.length +
    f.madeIn.length +
    (f.euOnly ? 1 : 0) +
    (f.vegan ? 1 : 0) +
    (f.fairLabor ? 1 : 0) +
    (f.recycled ? 1 : 0) +
    (f.longLasting ? 1 : 0)
  );
}
