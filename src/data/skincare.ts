// ============================================================================
// SKINCARE — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// TO ADD A NEW BRAND: append an object to SKINCARE_BRANDS below. Display order
// on /skincare follows array order — brands are never ranked or scored.
//
// TO ADD A NEW BADGE: see src/lib/badges.ts (SKINCARE_BADGES). Each badge is a
// boolean field on this Brand type; setting it true lights the badge on the
// card + detail page. Example: `refillable: true` lights ♻️ Refillable.
//
// TO ADD A NEW FILTER: extend SKINCARE_FILTERS (arrayFacets for multi-select
// derived from data, boolFacets for badge chips that map to a badge key).
// ============================================================================

import type { FilterConfig, PriceBand } from "../lib/brand-filters";
import { SKINCARE_BADGES, getBadgesFor, type BadgeDef } from "../lib/badges";

export interface SkincareBrand {
  id: string;
  name: string;
  /** short "known for" tag, one line */
  knownFor: string;
  priceBand: PriceBand;
  /** 2-line honest summary shown on detail */
  summary: string;
  website: string;
  /** swap placeholder with real brand image here */
  image?: string;

  // "The full picture" — neutral factual rows on the detail page.
  keyIngredients: string[];
  certifications: string[];
  crueltyFreeAndVegan: string;
  packaging: string;
  madeIn: string;

  // ---- Badge flags (see SKINCARE_BADGES in src/lib/badges.ts). ----
  leapingBunny?: boolean;
  certifiedVegan?: boolean;
  refillable?: boolean;
  plasticFree?: boolean;
  organicRich?: boolean;
  bCorp?: boolean;
  carbonNeutral?: boolean;
  onePercentPlanet?: boolean;
  ewgVerified?: boolean;
  biodynamic?: boolean;
}

// Filter chips — value chips map to badge keys; array facets derived from data.
export const SKINCARE_FILTERS: FilterConfig<SkincareBrand> = {
  arrayFacets: [{ key: "certifications", label: "Certifications" }],
  boolFacets: [
    { key: "leapingBunny", label: "Cruelty-free", icon: "🐰" },
    { key: "certifiedVegan", label: "Vegan", icon: "🌱" },
    { key: "refillable", label: "Refillable", icon: "♻️" },
    { key: "plasticFree", label: "Plastic-free", icon: "🚫" },
    { key: "carbonNeutral", label: "Carbon-neutral", icon: "🌍" },
    { key: "organicRich", label: "Organic-rich", icon: "🌿" },
    { key: "bCorp", label: "B Corp", icon: "✅" },
  ],
};


// Display order = curated order. No scoring, no sorting.
export const SKINCARE_BRANDS: SkincareBrand[] = [
  {
    id: "activist-skincare",
    name: "Activist Skincare",
    knownFor: "Fully refillable high-performance skincare",
    priceBand: "€€€",
    summary:
      "The first fully refillable skincare line, delivering high-performance actives in glass bottles you refill from return pouches, Leaping Bunny certified and plastic-free.",
    website: "https://activistskincare.com",
    keyIngredients: [
      "Vitamin C",
      "Niacinamide",
      "Hyaluronic acid",
      "CoQ10",
      "Organic botanicals",
    ],
    certifications: ["Leaping Bunny", "1% for the Planet"],
    crueltyFreeAndVegan: "Leaping Bunny certified; vegan formulas.",
    packaging: "100% refillable — glass bottles + return pouches, plastic-free shipping.",
    madeIn: "USA",
    leapingBunny: true,
    refillable: true,
    certifiedVegan: true,
    plasticFree: true,
    onePercentPlanet: true,
  },
  {
    id: "elate-cosmetics",
    name: "Elate Cosmetics",
    knownFor: "Refillable, B Corp, 100% vegan",
    priceBand: "€€",
    summary:
      "A Canadian B Corp built around refills, with bamboo compacts and seed-paper packaging, formulas that are 75% organic and fully vegan.",
    website: "https://elatebeauty.com",
    keyIngredients: [
      "~75% organic botanicals",
      "Free from parabens, phthalates, synthetic fragrance",
    ],
    certifications: ["B Corp", "Leaping Bunny", "PETA Vegan"],
    crueltyFreeAndVegan: "100% vegan, Leaping Bunny + PETA certified.",
    packaging:
      "Refillable FSC bamboo compacts, magnetic pans, compostable sugarcane + seed-paper refills; PACT plastic recycling.",
    madeIn: "Canada",
    bCorp: true,
    leapingBunny: true,
    certifiedVegan: true,
    refillable: true,
    organicRich: true,
  },
  {
    id: "plaine-products",
    name: "Plaine Products",
    knownFor: "Returnable aluminum, carbon-neutral",
    priceBand: "€€",
    summary:
      "A B Corp that replaced bathroom plastic with returnable aluminium bottles you send back to be refilled, woman-owned, carbon-neutral and fully vegan.",
    website: "https://plaineproducts.com",
    keyIngredients: ["Plant-based, non-GMO", "Sulfate/paraben-free"],
    certifications: ["B Corp", "Leaping Bunny", "1% for the Planet"],
    crueltyFreeAndVegan: "Leaping Bunny certified; vegan.",
    packaging:
      "Returnable/refillable aluminum bottles (closed loop); bulk refills via zero-waste stores.",
    madeIn: "USA; carbon-neutral shipping",
    bCorp: true,
    leapingBunny: true,
    refillable: true,
    certifiedVegan: true,
    carbonNeutral: true,
    onePercentPlanet: true,
  },
  {
    id: "cocokind",
    name: "cocokind",
    knownFor: "Affordable, heavily-certified clean skincare",
    priceBand: "€",
    summary:
      "Affordable clean skincare with a rare depth of certification, B Corp, Climate Neutral and Leaping Bunny, with a carbon-footprint label on every product.",
    website: "https://cocokind.com",
    keyIngredients: ["Organic-forward plant actives (coconut oil, matcha)"],
    certifications: ["B Corp", "Leaping Bunny", "Climate Neutral", "1% for the Planet"],
    crueltyFreeAndVegan: "Leaping Bunny certified; many (not all) products vegan.",
    packaging:
      "Recyclable with carbon-footprint labels; some tubes 50% post-industrial plastic.",
    madeIn: "USA",
    bCorp: true,
    leapingBunny: true,
    carbonNeutral: true,
    onePercentPlanet: true,
  },
  {
    id: "ilia-beauty",
    name: "ILIA Beauty",
    knownFor: "Skin-first clean makeup, recycled packaging",
    priceBand: "€€€",
    summary:
      "Skin-first tinted essentials in recycled aluminium and glass, with refillable complexion products and full ingredient transparency, Leaping Bunny certified.",
    website: "https://iliabeauty.com",
    keyIngredients: [
      "Squalane",
      "Niacinamide",
      "Hyaluronic acid",
      "Plant actives + safe synthetics",
    ],
    certifications: ["Leaping Bunny"],
    crueltyFreeAndVegan:
      "Leaping Bunny certified; most products vegan — 6 contain ethically-sourced beeswax (not 100% vegan). Owned by Clarins (parent not cruelty-free); ILIA itself is Leaping Bunny certified. Not certified organic — organic percentages vary.",
    packaging: "Recycled aluminum, glass, PCR; refillable complexion products.",
    madeIn: "Mostly USA",
    leapingBunny: true,
    refillable: true,
  },
  {
    id: "meow-meow-tweet",
    name: "Meow Meow Tweet",
    knownFor: "Zero-waste, palm-oil-free, refillable",
    priceBand: "€€",
    summary:
      "Small-batch, palm-oil-free skincare with a genuinely zero-waste refill system and compostable packaging, made from organic, regeneratively sourced botanicals.",
    website: "https://meowmeowtweet.com",
    keyIngredients: [
      "Organic, regeneratively-sourced botanicals",
      "Palm-oil-free",
    ],
    certifications: ["Leaping Bunny"],
    crueltyFreeAndVegan: "Leaping Bunny certified; vegan.",
    packaging: "Compostable + recyclable; bulk refill closed loop.",
    madeIn: "USA (small-batch)",
    leapingBunny: true,
    refillable: true,
    plasticFree: true,
    certifiedVegan: true,
    organicRich: true,
  },
  {
    id: "inika-organic",
    name: "INIKA Organic",
    knownFor: "Certified-organic, vegan, widely available",
    priceBand: "€€",
    summary:
      "Certified-organic makeup and skincare that is fully vegan and cruelty-free, with a mail-back empties programme and some of the widest shipping reach here.",
    website: "https://inikaorganic.com",
    keyIngredients: ["Certified-organic botanicals", "Natural-origin focus"],
    certifications: ["Certified organic", "PETA Vegan", "Leaping Bunny"],
    crueltyFreeAndVegan: "Vegan + cruelty-free.",
    packaging: "Recyclable + mail-back empties programme.",
    madeIn: "Australia",
    organicRich: true,
    certifiedVegan: true,
    leapingBunny: true,
  },
  {
    id: "oway",
    name: "Oway",
    knownFor: "Biodynamic farm-grown, carbon-neutral",
    priceBand: "€€€",
    summary:
      "Italian skincare grown on the brand's own biodynamic farm, made with renewable energy and packaged in glass and aluminium, PETA vegan and carbon-neutral.",
    website: "https://oway.com",
    keyIngredients: ["90–95% botanical", "Biodynamic farm-grown in Italy"],
    certifications: ["PETA Vegan", "Carbon-neutral"],
    crueltyFreeAndVegan: "PETA vegan + cruelty-free.",
    packaging: "Glass jars + aluminum tubes; renewable-powered production.",
    madeIn: "Italy",
    certifiedVegan: true,
    carbonNeutral: true,
    biodynamic: true,
  },
  {
    id: "attitude",
    name: "Attitude",
    knownFor: "EWG-verified, plastic-free solids",
    priceBand: "€",
    summary:
      "EWG-verified, plant-based skincare in plastic-free solid formats that cut out the bottle entirely, vegan, cruelty-free and tree-planting with every purchase.",
    website: "https://attitudeliving.com",
    keyIngredients: ["92.9% natural-origin, plant-based"],
    certifications: ["EWG Verified"],
    crueltyFreeAndVegan: "Vegan + cruelty-free.",
    packaging: "Plastic-free solid formats.",
    madeIn: "Canada",
    ewgVerified: true,
    plasticFree: true,
    certifiedVegan: true,
  },
  {
    id: "ursa-major",
    name: "Ursa Major",
    knownFor: "Plant-powered, plastic-negative",
    priceBand: "€€",
    summary:
      "Plant-powered skincare free of petrochemicals and synthetic fragrance, from a plastic-negative, carbon-neutral brand with a clean formulation focus.",
    website: "https://ursamajor.com",
    keyIngredients: [
      "Sea fennel",
      "Shea butter",
      "Plant actives",
      "No petrochemicals or synthetic fragrance",
    ],
    certifications: ["Plastic-negative", "Carbon-neutral"],
    crueltyFreeAndVegan: "Cruelty-free; mostly vegan.",
    packaging: "Recyclable.",
    madeIn: "USA",
    carbonNeutral: true,
  },
];

export function getSkincareBrand(id: string) {
  return SKINCARE_BRANDS.find((b) => b.id === id);
}

export function getSkincareBrandBadges(b: SkincareBrand): BadgeDef[] {
  return getBadgesFor(b, SKINCARE_BADGES);
}

// ============================================================================
// PERSONAL MATCH — dimensions map to boolean fields on SkincareBrand.
// TO ADD A NEW MATCH DIMENSION: add an entry below. A new brand with the right
// boolean fields automatically participates — no per-brand tuning needed.
// ============================================================================
import type { MatchConfig } from "../lib/brand-match";

export const SKINCARE_MATCH: MatchConfig<SkincareBrand> = {
  includePricePreference: true,
  dimensions: [
    { key: "refillable", label: "Refillable", test: (b) => (b.refillable ? 1 : 0) },
    { key: "plasticFree", label: "Plastic-free", test: (b) => (b.plasticFree ? 1 : 0) },
    { key: "leapingBunny", label: "Cruelty-free", test: (b) => (b.leapingBunny ? 1 : 0) },
    { key: "vegan", label: "Vegan", test: (b) => (b.certifiedVegan ? 1 : 0) },
    { key: "organic", label: "Organic", test: (b) => (b.organicRich ? 1 : 0) },
    { key: "carbonNeutral", label: "Carbon-neutral", test: (b) => (b.carbonNeutral ? 1 : 0) },
    { key: "bCorp", label: "Certified / accountable", test: (b) => (b.bCorp ? 1 : 0) },
  ],
};
