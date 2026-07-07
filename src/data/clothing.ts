// ============================================================================
// CLOTHING — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// TO ADD A NEW BRAND: append an object to CLOTHING_BRANDS below. Display order
// on /clothing follows array order — brands are never ranked or scored.
//
// TO ADD A NEW BADGE: see src/lib/badges.ts. Each badge is a boolean field on
// this Brand type; setting it true lights that badge on the card + detail.
//
// TO ADD A NEW FILTER: add to CLOTHING_FILTERS below (arrayFacets for
// multi-select from data, boolFacets for badge chips that map to a badge key).
// ============================================================================

import type { FilterConfig, PriceBand } from "../lib/brand-filters";
import { CLOTHING_BADGES, getBadgesFor, type BadgeDef } from "../lib/badges";

export interface ClothingBrand {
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
  materials: string[];
  certifications: string[];
  laborAndWages: string;
  madeIn: string[];
  circularity: string;

  // ---- Badge flags (see src/lib/badges.ts). Only set true if EARNED. ----
  materialPioneer?: boolean;
  circularityChampion?: boolean;
  livingWageVerified?: boolean;
  fullyTransparent?: boolean;
  certifiedVegan?: boolean;
  bCorp?: boolean;
  climateCommitted?: boolean;
  organicCertified?: boolean;
  fairWearMember?: boolean;
  fairTrade?: boolean;
}

// Filter chips — a curated subset of badges shown as togglable pills.
export const CLOTHING_FILTERS: FilterConfig<ClothingBrand> = {
  arrayFacets: [
    { key: "materials", label: "Materials" },
    { key: "certifications", label: "Certifications" },
    { key: "madeIn", label: "Made in" },
  ],
  boolFacets: [
    { key: "materialPioneer", label: "Material Pioneer", icon: "🌱" },
    { key: "livingWageVerified", label: "Living Wage", icon: "🤝" },
    { key: "circularityChampion", label: "Circularity", icon: "♻️" },
    { key: "certifiedVegan", label: "Vegan", icon: "🐰" },
    { key: "bCorp", label: "B Corp", icon: "✅" },
  ],
};

// Display order = curated order. No scoring, no sorting.
export const CLOTHING_BRANDS: ClothingBrand[] = [
  {
    id: "pangaia",
    name: "PANGAIA",
    knownFor: "Bio-based material innovation",
    priceBand: "€€€",
    summary:
      "A materials-science company making everyday basics from next-gen fibres — flowers instead of feathers, fabric from fruit and seaweed. B Corp-accountable, with a resale program keeping clothes in use.",
    website: "https://pangaia.com",
    materials: [
      "FLWRDWN",
      "SeaCell (seaweed)",
      "Grape leather",
      "FRUTFIBER",
      "Organic cotton",
      "Recycled cotton",
    ],
    certifications: [
      "B Corp",
      "Fair Wear Foundation (Leader)",
      "GOTS",
      "GRS",
      "RWS",
      "FSC",
      "Climate Neutral",
      "1% for the Planet",
    ],
    laborAndWages:
      "Third-party audited factories; living wages paid at final production, with a program expanding toward the full supply chain.",
    madeIn: ["Portugal", "Italy"],
    circularity: "ReWear resale program; compostable packaging.",
    materialPioneer: true,
    bCorp: true,
    fullyTransparent: true,
    circularityChampion: true,
    climateCommitted: true,
  },
  {
    id: "armedangels",
    name: "ARMEDANGELS",
    knownFor: "Fair-labour transparency",
    priceBand: "€€",
    summary:
      "A Cologne brand proving fair wages and full supply-chain transparency can be standard, not exception — with a documented living-wage programme and a public factory list. Built on responsible organic and recycled fibres.",
    website: "https://armedangels.com",
    materials: [
      "TENCEL Lyocell",
      "LENZING ECOVERO",
      "Recycled polyester (GRS)",
      "GOTS organic cotton",
      "Organic linen",
      "Organic wool",
    ],
    certifications: [
      "GOTS",
      "GRS",
      "Fair Wear Foundation (Leader, 92 pts)",
      "Fairtrade",
      "PETA-Approved Vegan",
    ],
    laborAndWages:
      "Living Wage Project paid €182k in wage bonuses in Turkey (2020–2023); True Costing pricing transparency.",
    madeIn: ["Portugal", "Turkey", "Vietnam"],
    circularity: "Mono-material design for recyclability; carbon-offset shipping.",
    livingWageVerified: true,
    fullyTransparent: true,
    organicCertified: true,
    certifiedVegan: true,
    climateCommitted: true,
    fairWearMember: true,
  },
  {
    id: "ganni",
    name: "GANNI",
    knownFor: "Next-gen materials in mainstream fashion",
    priceBand: "€€€",
    summary:
      "A Copenhagen label pushing next-gen materials — grape leather, Circulose, mycelium — into contemporary fashion through its Fabrics of the Future programme. B Corp-certified with one of fashion's highest scores.",
    website: "https://ganni.com",
    materials: [
      "Circulose",
      "VEGEA grape leather",
      "Mycelium",
      "Certified organic cotton",
      "Recycled polyester",
      "TENCEL",
    ],
    certifications: ["B Corp (90.6)"],
    laborAndWages:
      "European production. Factory-level audit details not publicly published.",
    madeIn: ["Europe"],
    circularity: "Ganni Repeat resale platform.",
    bCorp: true,
    materialPioneer: true,
    circularityChampion: true,
  },
  {
    id: "patagonia",
    name: "Patagonia",
    knownFor: "Durability, repair & Fair Trade sewing",
    priceBand: "€€€",
    summary:
      "The outdoor brand that gives its profits to the planet and repairs your gear instead of selling you new. B Corp and Fair Trade Certified, built on recycled materials and radical longevity.",
    website: "https://patagonia.com",
    materials: [
      "Recycled polyester",
      "Recycled nylon (incl. recycled fishing nets)",
      "Organic cotton",
      "Responsible down",
      "Responsible wool",
    ],
    certifications: ["B Corp", "Fair Trade Certified (sewing)", "Bluesign", "1% for the Planet"],
    laborAndWages: "Fair Trade Certified factories; supplier list published.",
    madeIn: ["Global (audited)"],
    circularity: "Worn Wear repair and resale program.",
    bCorp: true,
    fairTrade: true,
    circularityChampion: true,
    climateCommitted: true,
  },
  {
    id: "organic-basics",
    name: "Organic Basics",
    knownFor: "Long-lasting organic basics",
    priceBand: "€€",
    summary:
      "Danish essentials designed to be worn for years, not seasons — organic cotton, recycled nylon and TENCEL basics with a low-impact ethos. GOTS-certified materials throughout.",
    website: "https://organicbasics.com",
    materials: ["Organic cotton", "Recycled nylon", "TENCEL"],
    certifications: ["GOTS"],
    laborAndWages: "Audited European suppliers.",
    madeIn: ["Portugal", "Turkey"],
    circularity: "Timeless-basics ethos; recycled ranges.",
    organicCertified: true,
  },
  {
    id: "tentree",
    name: "tentree",
    knownFor: "Reforestation with every purchase",
    priceBand: "€€",
    summary:
      "Canadian casualwear that plants ten trees for every item — over 100 million planted so far. B Corp and Climate Neutral, built on organic cotton and recycled fibres.",
    website: "https://tentree.com",
    materials: ["Organic cotton", "Recycled polyester", "TENCEL"],
    certifications: ["B Corp", "Climate Neutral Certified"],
    laborAndWages: "Audited factories; published code of conduct.",
    madeIn: ["Asia (audited)"],
    circularity: "Ten trees planted per item (100M+).",
    bCorp: true,
    climateCommitted: true,
    organicCertified: true,
  },
  {
    id: "kotn",
    name: "Kotn",
    knownFor: "Traceable Egyptian cotton & farmer impact",
    priceBand: "€€",
    summary:
      "Egyptian-cotton essentials traceable from farm to tee, from a B Corp that has built schools and supported thousands of cotton-farming families. Transparency at the raw-material source.",
    website: "https://kotn.com",
    materials: ["Egyptian cotton (organic transition)"],
    certifications: ["B Corp", "OEKO-TEX"],
    laborAndWages:
      "Direct farmer relationships; built 20+ schools and funds 2,000+ farms.",
    madeIn: ["Egypt", "Portugal"],
    circularity: "Durability-focused.",
    bCorp: true,
    fullyTransparent: true,
    organicCertified: true,
  },
  {
    id: "kuyichi",
    name: "Kuyichi",
    knownFor: "Pioneering sustainable denim",
    priceBand: "€€",
    summary:
      "One of the original sustainable denim pioneers (since 2001), tackling fashion's dirtiest product with organic and recycled cotton. Fair Wear member with GOTS-certified materials.",
    website: "https://kuyichi.com",
    materials: ["Organic cotton", "Recycled cotton", "TENCEL"],
    certifications: ["GOTS", "Fair Wear Foundation"],
    laborAndWages: "Fair Wear member; audited.",
    madeIn: ["Turkey", "Tunisia"],
    circularity: "Durable denim focus.",
    organicCertified: true,
    fairWearMember: true,
  },
  {
    id: "girlfriend-collective",
    name: "Girlfriend Collective",
    knownFor: "Recycled-material activewear",
    priceBand: "€€",
    summary:
      "Activewear made from recycled water bottles and fishing nets, in an inclusive size range, with a resale program that takes back worn pairs. Transparent about its recycled supply chain.",
    website: "https://girlfriend.com",
    materials: ["Recycled PET bottles", "Recycled fishing nets"],
    certifications: ["OEKO-TEX Standard 100"],
    laborAndWages: "SA8000-certified facility (Vietnam).",
    madeIn: ["Vietnam"],
    circularity: "\"Girlfriend to Girlfriend\" resale and recycling program.",
    circularityChampion: true,
    fullyTransparent: true,
    organicCertified: true,
  },
  {
    id: "everlane",
    name: "Everlane",
    knownFor: "Price & factory transparency",
    priceBand: "€€",
    summary:
      "Known for radical transparency — publishing the true cost and factory behind each product — with a growing line of recycled materials and a no-virgin-plastic commitment.",
    website: "https://everlane.com",
    materials: ["Organic cotton", "ReNew recycled polyester", "Recycled cashmere"],
    certifications: [
      "Publishes factory-level information (no single overarching third-party cert)",
    ],
    laborAndWages: "Publishes factory list and code of conduct; independent audits.",
    madeIn: ["Global (named factories)"],
    circularity: "No-virgin-plastic goal; recycled lines.",
    fullyTransparent: true,
    circularityChampion: true,
  },
];

export function getClothingBrand(id: string) {
  return CLOTHING_BRANDS.find((b) => b.id === id);
}

export function getClothingBrandBadges(b: ClothingBrand): BadgeDef[] {
  return getBadgesFor(b, CLOTHING_BADGES);
}
