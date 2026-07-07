// ============================================================================
// CLOTHING — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// TO ADD A NEW BRAND: append an object to BRANDS below. Any new value in
// materials / certifications / madeIn automatically becomes a filter option.
//
// TO ADD A NEW FILTER: add the field to the Brand type, then add it to
// CLOTHING_FILTERS (arrayFacets for multi-select, boolFacets for chips).
// ============================================================================

import type { FilterConfig, PriceBand } from "../lib/brand-filters";

export interface ClothingBrand {
  id: string;
  name: string;
  tagline: string;
  priceBand: PriceBand;
  website: string;
  // swap placeholder with real brand image here
  image?: string;
  whyWeChose: string;
  materials: string[];
  certifications: string[];
  madeIn: string[];
  materialInnovation: "Standard" | "High" | "Very high";
  fairLabor: boolean;
  recycled: boolean;
  veganOptions: boolean;
}

export const CLOTHING_FILTERS: FilterConfig<ClothingBrand> = {
  arrayFacets: [
    { key: "materials", label: "Materials" },
    { key: "certifications", label: "Certifications" },
    { key: "madeIn", label: "Made in" },
  ],
  boolFacets: [
    { key: "materialInnovation" as any, label: "Material innovation", icon: "🌱" },
    // ^ special-cased in matches via boolFacets? No — see below. Use a
    // dedicated boolean derived value below instead.
  ],
};

// The "Material innovation" chip is a boolean derived from materialInnovation
// being "High" or "Very high". Rewriting CLOTHING_FILTERS with real fields:
CLOTHING_FILTERS.boolFacets = [
  { key: "hasMaterialInnovation" as any, label: "Material innovation", icon: "🌱" },
  { key: "fairLabor", label: "Fair labor", icon: "🤝" },
  { key: "recycled", label: "Recycled", icon: "♻️" },
  { key: "veganOptions", label: "Vegan options", icon: "🐰" },
];

// Enrich raw data with derived boolean.
const RAW: ClothingBrand[] = [
  {
    id: "pangaia",
    name: "Pangaia",
    tagline: "Materials science, worn every day.",
    priceBand: "€€€",
    website: "https://pangaia.com",
    whyWeChose: "The rare label pushing bio-based fabrics out of the lab and into everyday basics.",
    materials: ["FLWRDWN", "SeaCell algae", "Nettle", "Grape leather", "Bio-nylon"],
    certifications: ["Bio-based innovation"],
    madeIn: ["UK", "Global"],
    materialInnovation: "Very high",
    fairLabor: false,
    recycled: true,
    veganOptions: true,
  },
  {
    id: "girlfriend-collective",
    name: "Girlfriend Collective",
    tagline: "Activewear from recycled bottles and nets.",
    priceBand: "€€",
    website: "https://girlfriend.com",
    whyWeChose: "Made-to-last activewear with an honest, published supply chain.",
    materials: ["Recycled PET", "Recycled fishing nets"],
    certifications: ["OEKO-TEX"],
    madeIn: ["Vietnam"],
    materialInnovation: "Standard",
    fairLabor: true,
    recycled: true,
    veganOptions: false,
  },
  {
    id: "ganni",
    name: "Ganni",
    tagline: "Copenhagen-cool with a circular experiment behind every drop.",
    priceBand: "€€€",
    website: "https://ganni.com",
    whyWeChose: "A design house treating each collection as a materials pilot.",
    materials: ["Circulose", "VEGEA grape leather", "Mycelium"],
    certifications: ["B Corp"],
    madeIn: ["EU", "Global"],
    materialInnovation: "High",
    fairLabor: false,
    recycled: true,
    veganOptions: false,
  },
  {
    id: "armedangels",
    name: "ARMEDANGELS",
    tagline: "Everyday essentials with a certificate for everything.",
    priceBand: "€€",
    website: "https://armedangels.com",
    whyWeChose: "Basics you don't have to think about, made in audited European factories.",
    materials: ["Organic cotton", "LENZING ECOVERO", "Recycled"],
    certifications: ["GOTS", "GRS", "Fair Wear"],
    madeIn: ["Portugal", "Turkey"],
    materialInnovation: "Standard",
    fairLabor: true,
    recycled: true,
    veganOptions: true,
  },
  {
    id: "kuyichi",
    name: "Kuyichi",
    tagline: "The denim brand that started the organic-cotton conversation.",
    priceBand: "€€",
    website: "https://kuyichi.com",
    whyWeChose: "Twenty years of doing denim the harder, cleaner way.",
    materials: ["Organic cotton", "Recycled cotton", "TENCEL"],
    certifications: ["GOTS", "Fair Wear"],
    madeIn: ["Turkey", "Tunisia"],
    materialInnovation: "Standard",
    fairLabor: true,
    recycled: true,
    veganOptions: false,
  },
  {
    id: "patagonia",
    name: "Patagonia",
    tagline: "The outdoor gear you can pass down.",
    priceBand: "€€€",
    website: "https://patagonia.com",
    whyWeChose: "Repair-first design, and profits pointed back at the planet.",
    materials: ["Recycled polyester", "Recycled nylon", "Organic cotton"],
    certifications: ["B Corp", "Fair Trade", "Bluesign"],
    madeIn: ["Global"],
    materialInnovation: "Standard",
    fairLabor: true,
    recycled: true,
    veganOptions: false,
  },
  {
    id: "kotn",
    name: "Kotn",
    tagline: "Egyptian cotton, direct from the farmers who grow it.",
    priceBand: "€€",
    website: "https://kotn.com",
    whyWeChose: "Traceable single-fibre pieces from a founder-led cotton co-op.",
    materials: ["Egyptian cotton"],
    certifications: ["B Corp", "OEKO-TEX"],
    madeIn: ["Egypt", "Portugal"],
    materialInnovation: "Standard",
    fairLabor: true,
    recycled: false,
    veganOptions: false,
  },
  {
    id: "organic-basics",
    name: "Organic Basics",
    tagline: "Underwear and layers, quietly certified.",
    priceBand: "€€",
    website: "https://organicbasics.com",
    whyWeChose: "The basics drawer done properly, with the paperwork to prove it.",
    materials: ["Organic cotton", "Recycled nylon", "TENCEL"],
    certifications: ["GOTS"],
    madeIn: ["Europe"],
    materialInnovation: "Standard",
    fairLabor: false,
    recycled: true,
    veganOptions: true,
  },
  {
    id: "tentree",
    name: "tentree",
    tagline: "Everyday wear with ten trees planted per piece.",
    priceBand: "€€",
    website: "https://tentree.com",
    whyWeChose: "Casualwear paired with a serious, verified reforestation program.",
    materials: ["Organic cotton", "Recycled polyester", "TENCEL"],
    certifications: ["B Corp", "Climate Neutral"],
    madeIn: ["Asia"],
    materialInnovation: "Standard",
    fairLabor: false,
    recycled: true,
    veganOptions: false,
  },
  {
    id: "everlane",
    name: "Everlane",
    tagline: "Radical transparency, meet the modern wardrobe.",
    priceBand: "€€",
    website: "https://everlane.com",
    whyWeChose: "One of the first mainstream labels to publish factory-level costs.",
    materials: ["Organic cotton", "ReNew recycled"],
    certifications: ["Transparency-led"],
    madeIn: ["Global"],
    materialInnovation: "Standard",
    fairLabor: false,
    recycled: true,
    veganOptions: false,
  },
];

// Public brand list — derived boolean added for the "Material innovation" chip.
export const CLOTHING_BRANDS: (ClothingBrand & { hasMaterialInnovation: boolean })[] =
  RAW.map((b) => ({
    ...b,
    hasMaterialInnovation:
      b.materialInnovation === "High" || b.materialInnovation === "Very high",
  }));

export function getClothingBrand(id: string) {
  return CLOTHING_BRANDS.find((b) => b.id === id);
}
