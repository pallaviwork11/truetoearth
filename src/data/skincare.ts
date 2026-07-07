// ============================================================================
// SKINCARE — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// TO ADD A NEW BRAND: append an object to BRANDS below.
// TO ADD A NEW FILTER: extend the Brand type and SKINCARE_FILTERS.
// ============================================================================

import type { FilterConfig, PriceBand } from "../lib/brand-filters";

export interface SkincareBrand {
  id: string;
  name: string;
  tagline: string;
  priceBand: PriceBand;
  website: string;
  // swap placeholder with real brand image here
  image?: string;
  whyWeChose: string;
  keyIngredients: string[];
  certifications: string[];
  packaging: string;
  refillable: boolean;
  crueltyFree: boolean;
  vegan: boolean;
  plasticFree: boolean;
  carbonNeutral: boolean;
}

export const SKINCARE_FILTERS: FilterConfig<SkincareBrand> = {
  arrayFacets: [{ key: "certifications", label: "Certifications" }],
  boolFacets: [
    { key: "refillable", label: "Refillable", icon: "♻️" },
    { key: "plasticFree", label: "Plastic-free", icon: "🚫" },
    { key: "crueltyFree", label: "Cruelty-free", icon: "🐰" },
    { key: "vegan", label: "Vegan", icon: "🌱" },
    { key: "carbonNeutral", label: "Carbon-neutral", icon: "🌍" },
  ],
};

export const SKINCARE_BRANDS: SkincareBrand[] = [
  {
    id: "activist-skincare",
    name: "Activist Skincare",
    tagline: "Serious actives in a bottle you refill forever.",
    priceBand: "€€€",
    website: "https://activistskincare.com",
    whyWeChose: "A clinical formula range that solved the refill problem without cutting corners.",
    keyIngredients: ["Vitamin C", "Niacinamide", "Hyaluronic acid", "CoQ10"],
    certifications: ["Leaping Bunny", "1% for the Planet"],
    packaging: "100% refillable",
    refillable: true,
    crueltyFree: true,
    vegan: true,
    plasticFree: true,
    carbonNeutral: false,
  },
  {
    id: "ilia-beauty",
    name: "ILIA Beauty",
    tagline: "Skincare-first colour with a case that comes back.",
    priceBand: "€€€",
    website: "https://iliabeauty.com",
    whyWeChose: "The clean-beauty benchmark that made refillable complexion actually desirable.",
    keyIngredients: ["Squalane", "Plant actives"],
    certifications: ["Cruelty-free"],
    packaging: "Recycled aluminum and glass, refillable complexion",
    refillable: true,
    crueltyFree: true,
    vegan: false,
    plasticFree: false,
    carbonNeutral: false,
  },
  {
    id: "elate-cosmetics",
    name: "Elate Cosmetics",
    tagline: "Bamboo compacts and seed-paper refills.",
    priceBand: "€€",
    website: "https://elatebeauty.com",
    whyWeChose: "The rare colour brand where the packaging is as thoughtful as the formula.",
    keyIngredients: ["Organic botanicals"],
    certifications: ["B Corp", "Leaping Bunny"],
    packaging: "Bamboo compacts + seed-paper refills",
    refillable: true,
    crueltyFree: true,
    vegan: true,
    plasticFree: false,
    carbonNeutral: false,
  },
  {
    id: "plaine-products",
    name: "Plaine Products",
    tagline: "Ship-back aluminum bottles, no plastic ever.",
    priceBand: "€€",
    website: "https://plaineproducts.com",
    whyWeChose: "A refill loop that actually functions — bottles come back, get sanitised, refilled.",
    keyIngredients: ["Plant-based, non-GMO"],
    certifications: ["Cruelty-free", "Vegan"],
    packaging: "Refillable aluminum bottles",
    refillable: true,
    crueltyFree: true,
    vegan: true,
    plasticFree: true,
    carbonNeutral: false,
  },
  {
    id: "oway",
    name: "Oway",
    tagline: "Biodynamic haircare from an Italian farm collective.",
    priceBand: "€€€",
    website: "https://oway.com",
    whyWeChose: "Ingredients grown on their own biodynamic farms, bottled in glass.",
    keyIngredients: ["Biodynamic botanicals"],
    certifications: ["PETA vegan", "Carbon-neutral"],
    packaging: "Glass and aluminum",
    refillable: false,
    crueltyFree: true,
    vegan: true,
    plasticFree: false,
    carbonNeutral: true,
  },
  {
    id: "inika-organic",
    name: "INIKA Organic",
    tagline: "Certified-organic makeup that returns empties.",
    priceBand: "€€",
    website: "https://inikaorganic.com",
    whyWeChose: "Multi-certified pigments with a genuine empties-return scheme.",
    keyIngredients: ["Certified organic botanicals"],
    certifications: ["COSMOS", "PETA vegan"],
    packaging: "Recyclable + empties return",
    refillable: false,
    crueltyFree: true,
    vegan: true,
    plasticFree: false,
    carbonNeutral: false,
  },
  {
    id: "cocokind",
    name: "cocokind",
    tagline: "Approachable actives with a carbon label on the box.",
    priceBand: "€",
    website: "https://cocokind.com",
    whyWeChose: "One of the first mass-market lines to put a full carbon audit on the carton.",
    keyIngredients: ["Organic actives"],
    certifications: ["Cruelty-free"],
    packaging: "Recyclable + carbon labels",
    refillable: false,
    crueltyFree: true,
    vegan: false,
    plasticFree: false,
    carbonNeutral: false,
  },
  {
    id: "meow-meow-tweet",
    name: "Meow Meow Tweet",
    tagline: "Small-batch bars, bulk refills, compostable everything.",
    priceBand: "€€",
    website: "https://meowmeowtweet.com",
    whyWeChose: "A tiny Brooklyn maker doing the packaging work most brands still avoid.",
    keyIngredients: ["Organic, regenerative"],
    certifications: ["Leaping Bunny", "Palm-oil-free"],
    packaging: "Compostable + bulk refill",
    refillable: true,
    crueltyFree: true,
    vegan: true,
    plasticFree: true,
    carbonNeutral: false,
  },
  {
    id: "attitude",
    name: "Attitude",
    tagline: "Solid, plastic-free personal care at a fair price.",
    priceBand: "€",
    website: "https://attitudeliving.com",
    whyWeChose: "EWG-verified formulas in a genuinely plastic-free format.",
    keyIngredients: ["92.9% natural origin"],
    certifications: ["EWG-verified"],
    packaging: "Plastic-free solid",
    refillable: false,
    crueltyFree: true,
    vegan: true,
    plasticFree: true,
    carbonNeutral: false,
  },
  {
    id: "ursa-major",
    name: "Ursa Major",
    tagline: "High-performance skincare, plastic-negative footprint.",
    priceBand: "€€",
    website: "https://ursamajor.com",
    whyWeChose: "A grown-up daily-care line that offsets more plastic than it uses.",
    keyIngredients: ["Sea fennel", "Shea", "Plant actives"],
    certifications: ["Plastic-negative"],
    packaging: "Recyclable",
    refillable: false,
    crueltyFree: true,
    vegan: false,
    plasticFree: false,
    carbonNeutral: false,
  },
];

export function getSkincareBrand(id: string) {
  return SKINCARE_BRANDS.find((b) => b.id === id);
}
