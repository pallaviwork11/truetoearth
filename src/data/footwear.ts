// ============================================================================
// FOOTWEAR — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// TO ADD A NEW PRODUCT: append a new object to the PRODUCTS array below.
//   Every array field will automatically become a filter option — no filter
//   code needs to be touched.
//
// TO ADD A NEW FILTER FACET: add an entry to FILTER_FACETS in
//   src/lib/filters.ts and add the field to the Product type. The listing
//   page derives its dropdown options from the data automatically.
// ============================================================================

import img1 from "../assets/clay-sneaker-1.jpg";
import img2 from "../assets/clay-sneaker-2.jpg";
import img3 from "../assets/clay-sneaker-3.jpg";
import img4 from "../assets/clay-sneaker-4.jpg";
import img5 from "../assets/clay-sneaker-5.jpg";
import img6 from "../assets/clay-sneaker-6.jpg";
import img7 from "../assets/clay-sneaker-7.jpg";
import img8 from "../assets/clay-sneaker-8.jpg";

export type SubCategory = "everyday" | "active" | "slipon";
export type PriceBand = "€" | "€€" | "€€€";

export const SUBCATEGORIES: {
  id: SubCategory;
  label: string;
  blurb: string;
  image: string;
}[] = [
  {
    id: "everyday",
    label: "Everyday Sneakers",
    blurb: "The one pair you'll actually wear out.",
    image: img1,
  },
  {
    id: "active",
    label: "Active & Performance",
    blurb: "Built to run, hike and last.",
    image: img4,
  },
  {
    id: "slipon",
    label: "Slip-Ons & Loafers",
    blurb: "Softer shapes for softer days.",
    image: img3,
  },
];

export interface Product {
  id: string;
  brand: string;
  name: string;
  subcategory: SubCategory;
  priceBand: PriceBand;
  priceExact: string;
  image: string;
  website: string;

  // filterable arrays — every value here becomes a filter option automatically
  materials: string[];
  certifications: string[];
  madeIn: string[];

  // boolean value toggles
  euMade: boolean;
  vegan: boolean;
  fairLabor: boolean;
  recycled: boolean;
  longLasting: boolean;

  // editorial copy
  whyWeChose: string;
  founded: string;
  headquarters: string;
  standout: string;
  considerations: string;
}

const EU_COUNTRIES = new Set([
  "Portugal",
  "Spain",
  "France",
  "Italy",
  "Czech Republic",
]);

const isEU = (countries: string[]) => countries.some((c) => EU_COUNTRIES.has(c));

// ---------------------------------------------------------------------------
// PRODUCTS
// ---------------------------------------------------------------------------
const RAW_PRODUCTS: Omit<Product, "euMade">[] = [
  {
    id: "veja-campo",
    brand: "Veja",
    name: "Campo Chromefree",
    subcategory: "everyday",
    priceBand: "€€",
    priceExact: "€150",
    image: img1,
    website: "https://veja-store.com",
    materials: ["LWG-certified leather", "Natural rubber", "Organic cotton"],
    certifications: ["B Corp", "Leather Working Group (LWG)", "Fairtrade/FLO-CERT"],
    madeIn: ["Brazil"],
    vegan: false,
    fairLabor: true,
    recycled: false,
    longLasting: true,
    whyWeChose: "The one white sneaker with a supply chain you can actually read.",
    founded: "2005",
    headquarters: "Paris, France",
    standout: "Chrome-free leather and wild Amazonian rubber, sourced through published fair-trade cooperatives.",
    considerations: "Leather-based, so not vegan. Resole service available but limited outside Europe.",
  },
  {
    id: "cariuma-oca",
    brand: "Cariuma",
    name: "OCA Low Canvas",
    subcategory: "everyday",
    priceBand: "€",
    priceExact: "€79",
    image: img2,
    website: "https://cariuma.com",
    materials: ["Organic cotton", "Natural rubber", "Cork"],
    certifications: ["PETA-Approved Vegan", "WRAP", "FSC"],
    madeIn: ["Brazil"],
    vegan: true,
    fairLabor: true,
    recycled: false,
    longLasting: false,
    whyWeChose: "A plimsoll that quietly does everything a canvas shoe should.",
    founded: "2018",
    headquarters: "Rio de Janeiro, Brazil",
    standout: "Two trees planted per pair through a Brazilian Atlantic Forest partnership.",
    considerations: "Not built for hard wear; expect two to three years of casual use.",
  },
  {
    id: "flamingos-life-classic",
    brand: "Flamingos' Life",
    name: "Classic 70's Vegan",
    subcategory: "everyday",
    priceBand: "€€",
    priceExact: "€95",
    image: img3,
    website: "https://flamingoslife.com",
    materials: ["Organic cotton", "Recycled polyester (rPET)", "Corn-based vegan leather"],
    certifications: ["PETA-Approved Vegan", "GOTS", "OEKO-TEX"],
    madeIn: ["Spain"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: false,
    whyWeChose: "A retro trainer made by hand in a workshop you could visit.",
    founded: "2015",
    headquarters: "La Rioja, Spain",
    standout: "Made in a small family atelier in northern Spain with a bio-based corn-leather upper.",
    considerations: "Corn-leather upper creases more visibly than traditional leather.",
  },
  {
    id: "nothing-new-classic",
    brand: "Nothing New",
    name: "Classic Low",
    subcategory: "everyday",
    priceBand: "€€",
    priceExact: "€135",
    image: img5,
    website: "https://nothingnew.com",
    materials: ["Recycled polyester (rPET)", "Recycled ocean plastic", "Natural rubber"],
    certifications: ["Climate Neutral", "PETA-Approved Vegan", "Bluesign"],
    madeIn: ["Vietnam"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: false,
    whyWeChose: "Every component recycled — even the box it arrives in.",
    founded: "2019",
    headquarters: "Portland, USA",
    standout: "End-of-life take-back program; new pair discounted when you return the old one.",
    considerations: "Recycled synthetics wear faster than leather; expect two to three years.",
  },
  {
    id: "yatay-model-one",
    brand: "Yatay",
    name: "Model One",
    subcategory: "everyday",
    priceBand: "€€€",
    priceExact: "€245",
    image: img6,
    website: "https://yatay.it",
    materials: ["Corn-based vegan leather", "Recycled polyester (rPET)", "Natural rubber"],
    certifications: ["PETA-Approved Vegan", "Cradle to Cradle"],
    madeIn: ["Italy"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: true,
    whyWeChose: "The rare vegan high-top that actually looks like it belongs in Milan.",
    founded: "2018",
    headquarters: "Milan, Italy",
    standout: "Bio-based upper made from field maize, assembled in a family-run Marche atelier.",
    considerations: "Premium price; limited stockists outside Europe.",
  },
  {
    id: "allbirds-tree-runner",
    brand: "Allbirds",
    name: "Tree Runner",
    subcategory: "active",
    priceBand: "€€",
    priceExact: "€110",
    image: img4,
    website: "https://allbirds.com",
    materials: ["Eucalyptus/TENCEL", "Sugarcane foam", "Merino wool"],
    certifications: ["B Corp", "FSC", "ZQ Merino"],
    madeIn: ["Vietnam"],
    vegan: false,
    fairLabor: true,
    recycled: false,
    longLasting: true,
    whyWeChose: "Not the greenest runner on earth — the most honest one.",
    founded: "2016",
    headquarters: "San Francisco, USA",
    standout: "Every product carbon-labelled, from raw material to warehouse.",
    considerations: "Wool blend means it's not vegan; midsole compresses over long runs.",
  },
  {
    id: "veja-condor",
    brand: "Veja",
    name: "Condor 3 Runner",
    subcategory: "active",
    priceBand: "€€€",
    priceExact: "€180",
    image: img7,
    website: "https://veja-store.com",
    materials: ["Recycled polyester (rPET)", "Sugarcane foam", "Natural rubber"],
    certifications: ["B Corp", "Fairtrade/FLO-CERT", "Bluesign"],
    madeIn: ["Brazil"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: true,
    whyWeChose: "A performance runner that doesn't hide its supply chain.",
    founded: "2005",
    headquarters: "Paris, France",
    standout: "Modular design with a rebuildable sole; every material publicly traced.",
    considerations: "Firmer ride than mainstream trainers; needs a break-in.",
  },
  {
    id: "on-cloudneo",
    brand: "On",
    name: "Cloudneo Subscription Runner",
    subcategory: "active",
    priceBand: "€€€",
    priceExact: "€30/month",
    image: img8,
    website: "https://on.com",
    materials: ["Recycled polyester (rPET)", "Sugarcane foam"],
    certifications: ["Climate Neutral", "Bluesign"],
    madeIn: ["Vietnam"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: true,
    whyWeChose: "A running shoe you rent — and never throw away.",
    founded: "2010",
    headquarters: "Zurich, Switzerland",
    standout: "Fully recyclable castor-bean bio-nylon, returned and remade into the next pair.",
    considerations: "Subscription-only; you never actually own the shoe.",
  },
  {
    id: "vivobarefoot-primus",
    brand: "Vivobarefoot",
    name: "Primus Lite Knit",
    subcategory: "active",
    priceBand: "€€",
    priceExact: "€140",
    image: img4,
    website: "https://vivobarefoot.com",
    materials: ["Recycled polyester (rPET)", "Bamboo", "Hemp"],
    certifications: ["B Corp", "OEKO-TEX"],
    madeIn: ["Portugal", "Vietnam"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: true,
    whyWeChose: "Minimalist trainers with a repair-and-resole service built in.",
    founded: "2012",
    headquarters: "London, UK",
    standout: "ReVivo circular program repairs, refurbishes and resells returned pairs.",
    considerations: "Barefoot-style sole takes real adjustment if you're used to cushioning.",
  },
  {
    id: "sabah-baba",
    brand: "Sabah",
    name: "Baba Loafer",
    subcategory: "slipon",
    priceBand: "€€",
    priceExact: "€195",
    image: img3,
    website: "https://sabah.am",
    materials: ["Vegetable-tanned leather", "Linen"],
    certifications: ["Leather Working Group (LWG)"],
    madeIn: ["Turkey"],
    vegan: false,
    fairLabor: true,
    recycled: false,
    longLasting: true,
    whyWeChose: "One shape, one workshop, decades of practice — and it shows.",
    founded: "2013",
    headquarters: "New York, USA",
    standout: "Hand-stitched by a single family workshop in southeastern Turkey.",
    considerations: "Leather-based; no vegan version.",
  },
  {
    id: "po-zu-sneaker-loafer",
    brand: "Po-Zu",
    name: "Sneaker Loafer",
    subcategory: "slipon",
    priceBand: "€€",
    priceExact: "€165",
    image: img6,
    website: "https://po-zu.com",
    materials: ["Organic cotton", "Cork", "Natural rubber", "Jute"],
    certifications: ["GOTS", "PETA-Approved Vegan", "FSC"],
    madeIn: ["Portugal"],
    vegan: true,
    fairLabor: true,
    recycled: false,
    longLasting: true,
    whyWeChose: "A slip-on that treats comfort as an ethical stance.",
    founded: "2006",
    headquarters: "London, UK",
    standout: "Foot-mattress cork-and-coconut footbed moulds to your foot over weeks.",
    considerations: "Sizing runs generous — go half a size down.",
  },
  {
    id: "rothys-point",
    brand: "Rothy's",
    name: "The Point",
    subcategory: "slipon",
    priceBand: "€€",
    priceExact: "€165",
    image: img2,
    website: "https://rothys.com",
    materials: ["Recycled polyester (rPET)", "Recycled ocean plastic"],
    certifications: ["Climate Neutral", "PETA-Approved Vegan"],
    madeIn: ["China"],
    vegan: true,
    fairLabor: true,
    recycled: true,
    longLasting: false,
    whyWeChose: "The washable knit flat that made recycled plastic feel elegant.",
    founded: "2012",
    headquarters: "San Francisco, USA",
    standout: "Fully machine washable and knitted from single-use plastic bottles.",
    considerations: "Recycled polyester still sheds microplastics in the wash.",
  },
  {
    id: "grand-step-nature-loafer",
    brand: "Grand Step Shoes",
    name: "Nature Loafer",
    subcategory: "slipon",
    priceBand: "€€",
    priceExact: "€139",
    image: img1,
    website: "https://grand-step-shoes.com",
    materials: ["Cork", "Recycled wool", "Vegetable-tanned leather"],
    certifications: ["OEKO-TEX", "SA8000"],
    madeIn: ["Czech Republic"],
    vegan: false,
    fairLabor: true,
    recycled: true,
    longLasting: true,
    whyWeChose: "German attention to detail, made in a single Czech workshop.",
    founded: "1995",
    headquarters: "Bremen, Germany",
    standout: "Cork-and-recycled-wool insole, fully replaceable when worn.",
    considerations: "Wool blend means it isn't vegan.",
  },
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((p) => ({
  ...p,
  euMade: isEU(p.madeIn),
}));

export const PRICE_BANDS: PriceBand[] = ["€", "€€", "€€€"];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
export function getSubcategory(id: string) {
  return SUBCATEGORIES.find((s) => s.id === id);
}
