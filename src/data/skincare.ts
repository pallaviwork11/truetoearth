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
      "The world's-first fully refillable skincare line — high-performance actives in glass bottles you refill from return pouches, not replace. Leaping Bunny certified and plastic-free in shipping.",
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
      "A Canadian B Corp built around refills — bamboo compacts, magnetic pans and seed-paper packaging, with formulas that are 75% organic and fully vegan. One of the most complete refill systems in clean beauty.",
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
      "A B Corp that replaced bathroom plastic with returnable aluminum bottles — send the empties back, they sanitize and refill. Woman-owned, carbon-neutral, and fully vegan.",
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
      "Affordable clean skincare — sold at Target — with a serious certification stack: B Corp, Climate Neutral, 1% for the Planet, and carbon-footprint labels on the packaging. Accessible sustainability.",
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
      "Skin-first tinted essentials in recycled aluminum and glass, with refillable complexion products and a searchable ingredient database. Leaping Bunny certified, and transparent about what isn't perfect.",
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
      "Small-batch, palm-oil-free skincare with a genuinely zero-waste refill system and compostable packaging. Leaping Bunny certified with organic, regeneratively-sourced ingredients.",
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
      "Australian certified-organic makeup and skincare — vegan, cruelty-free, and made to a \"Pure Products\" standard, with a mail-back empties programme. Among the widest-shipping brands here.",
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
      "Italian skincare and haircare grown on the brand's own biodynamic farm, made with 100% renewable energy and packaged in glass and aluminum. PETA vegan and carbon-neutral.",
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
      "EWG-verified, plant-based skincare in plastic-free solid formats — bars and solids that cut out the bottle entirely. Vegan, cruelty-free, and plants a tree per purchase.",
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
      "Plant-powered skincare with no petrochemicals or synthetic fragrance, from a plastic-negative, carbon-neutral brand. Gender-inclusive essentials with a clean formulation focus.",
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
