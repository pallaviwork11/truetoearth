// ============================================================================
// BADGE SYSTEM — positive-only strength badges for brands.
// ----------------------------------------------------------------------------
// TO ADD A NEW BADGE:
//   1. Add an entry to CLOTHING_BADGES below (id, icon, label, description).
//   2. Add a matching boolean field on ClothingBrand in src/data/clothing.ts.
//   3. Set that field to true on any brand that has earned it.
// The badge automatically appears on cards, detail pages, and (if listed in
// CLOTHING_FILTERS.boolFacets) as a filter chip.
// ============================================================================

export interface BadgeDef {
  /** matches a boolean field name on the brand */
  key: string;
  icon: string;
  label: string;
  /** one-line tooltip explaining what earning this badge means */
  description: string;
}

export const CLOTHING_BADGES: BadgeDef[] = [
  {
    key: "materialPioneer",
    icon: "🌱",
    label: "Material Pioneer",
    description: "Actively developing next-generation, bio-based, or novel low-impact fibres.",
  },
  {
    key: "circularityChampion",
    icon: "♻️",
    label: "Circularity Champion",
    description: "Runs a resale, repair, take-back, or closed-loop program keeping clothes in use.",
  },
  {
    key: "livingWageVerified",
    icon: "🤝",
    label: "Living Wage Verified",
    description: "Documented living-wage program at production, verified by a third party.",
  },
  {
    key: "fullyTransparent",
    icon: "🔍",
    label: "Fully Transparent",
    description: "Publishes factory-level information and traceable supply chain details.",
  },
  {
    key: "certifiedVegan",
    icon: "🐰",
    label: "Certified Vegan",
    description: "Independently certified vegan (e.g. PETA-Approved Vegan).",
  },
  {
    key: "bCorp",
    icon: "✅",
    label: "B Corp",
    description: "Certified B Corporation — meets verified standards of social and environmental performance.",
  },
  {
    key: "climateCommitted",
    icon: "🌍",
    label: "Climate Committed",
    description: "Verified climate action: Climate Neutral, 1% for the Planet, or equivalent.",
  },
  {
    key: "organicCertified",
    icon: "🌾",
    label: "Organic Certified",
    description: "Uses GOTS-certified or equivalent organic fibres across core collections.",
  },
  {
    key: "fairWearMember",
    icon: "🤝",
    label: "Fair Wear Member",
    description: "Member of the Fair Wear Foundation, working toward fair labour conditions.",
  },
  {
    key: "fairTrade",
    icon: "🤝",
    label: "Fair Trade",
    description: "Fair Trade Certified production at sewing or material level.",
  },
];

// ============================================================================
// SKINCARE BADGES — different vocabulary from clothing.
// TO ADD A NEW SKINCARE BADGE:
//   1. Add an entry to SKINCARE_BADGES below (key, icon, label, description).
//   2. Add a matching boolean field on SkincareBrand in src/data/skincare.ts.
//   3. Set it true on brands that have earned it — badge auto-appears on card,
//      detail, and (if listed in SKINCARE_FILTERS.boolFacets) as a filter chip.
// ============================================================================
export const SKINCARE_BADGES: BadgeDef[] = [
  {
    key: "leapingBunny",
    icon: "🐰",
    label: "Leaping Bunny",
    description: "Leaping Bunny certified — no animal testing at any stage of production.",
  },
  {
    key: "certifiedVegan",
    icon: "🌱",
    label: "Certified Vegan",
    description: "Independently verified vegan formulas (e.g. PETA-Approved Vegan).",
  },
  {
    key: "refillable",
    icon: "♻️",
    label: "Refillable",
    description: "Genuine refill system — return pouches, closed-loop bottles, or bulk refills.",
  },
  {
    key: "plasticFree",
    icon: "🚫",
    label: "Plastic-Free",
    description: "Plastic-free packaging or solid formats that skip the bottle entirely.",
  },
  {
    key: "organicRich",
    icon: "🌾",
    label: "Organic-Rich",
    description: "Formulas built on certified-organic botanicals across the range.",
  },
  {
    key: "bCorp",
    icon: "✅",
    label: "B Corp",
    description: "Certified B Corporation — verified social and environmental standards.",
  },
  {
    key: "carbonNeutral",
    icon: "🌍",
    label: "Carbon-Neutral",
    description: "Verified carbon-neutral operations or Climate Neutral certified.",
  },
  {
    key: "onePercentPlanet",
    icon: "🌏",
    label: "1% for the Planet",
    description: "Member of 1% for the Planet — 1% of revenue to environmental causes.",
  },
  {
    key: "ewgVerified",
    icon: "🔬",
    label: "EWG Verified",
    description: "EWG Verified — meets the Environmental Working Group's strictest ingredient standards.",
  },
  {
    key: "biodynamic",
    icon: "🌿",
    label: "Biodynamic",
    description: "Ingredients grown on certified biodynamic farms.",
  },
];

export function getBadgesFor<T extends Record<string, any>>(
  brand: T,
  defs: BadgeDef[] = CLOTHING_BADGES,
): BadgeDef[] {
  return defs.filter((b) => brand[b.key]);
}
