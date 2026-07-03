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
export type Criterion =
  | "materials"
  | "labor"
  | "certified"
  | "vegan"
  | "recycled"
  | "eu"
  | "longlasting";

export const SUBCATEGORIES: { id: SubCategory; label: string }[] = [
  { id: "everyday", label: "Everyday Sneakers" },
  { id: "active", label: "Active & Performance" },
  { id: "slipon", label: "Slip-Ons & Loafers" },
];

export const CRITERIA: {
  id: Criterion;
  icon: string;
  label: string;
}[] = [
  { id: "materials", icon: "🌱", label: "Materials" },
  { id: "labor", icon: "🤝", label: "Fair labor" },
  { id: "certified", icon: "✅", label: "Certified" },
  { id: "vegan", icon: "🐰", label: "Vegan" },
  { id: "recycled", icon: "♻️", label: "Recycled" },
  { id: "eu", icon: "📍", label: "EU-made" },
  { id: "longlasting", icon: "⏳", label: "Long-lasting" },
];

export interface Product {
  id: string;
  subcategory: SubCategory;
  brand: string;
  name: string;
  image: string;
  priceBand: PriceBand;
  criteria: Criterion[];
  materials: string;
  certification: string;
  madeIn: string;
  labor: string;
  recyclable: string;
  longevity: string;
  whyChosen: string;
  brandUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "veja-campo",
    subcategory: "everyday",
    brand: "Veja",
    name: "Campo Chromefree",
    image: img1,
    priceBand: "€€",
    criteria: ["materials", "labor", "certified", "longlasting"],
    materials: "Chrome-free leather, wild rubber sole",
    certification: "B Corp · Amazonian rubber",
    madeIn: "Brazil",
    labor: "Fair-trade cooperatives, published factory list",
    recyclable: "Resoleable; leather biodegrades",
    longevity: "3–5 years everyday wear",
    whyChosen:
      "The one white sneaker with a supply chain you can actually read.",
    brandUrl: "https://veja-store.com",
  },
  {
    id: "cariuma-oca",
    subcategory: "everyday",
    brand: "Cariuma",
    name: "OCA Low Canvas",
    image: img2,
    priceBand: "€",
    criteria: ["materials", "vegan", "certified", "recycled"],
    materials: "Organic cotton canvas, natural rubber",
    certification: "IBD Organic · PETA-approved",
    madeIn: "Brazil",
    labor: "SMETA-audited workshops",
    recyclable: "Fully vegan; two trees planted per pair",
    longevity: "2–3 years",
    whyChosen: "A plimsoll that quietly does everything a canvas shoe should.",
    brandUrl: "https://cariuma.com",
  },
  {
    id: "allbirds-tree-runner",
    subcategory: "active",
    brand: "Allbirds",
    name: "Tree Runner",
    image: img4,
    priceBand: "€€",
    criteria: ["materials", "certified", "vegan", "longlasting"],
    materials: "FSC eucalyptus knit, sugarcane sole",
    certification: "B Corp · FSC-certified",
    madeIn: "Vietnam",
    labor: "Published wage audits",
    recyclable: "Machine washable; carbon-labelled",
    longevity: "500+ km",
    whyChosen: "Not the greenest runner on earth — the most honest one.",
    brandUrl: "https://allbirds.com",
  },
  {
    id: "nothing-new-classic",
    subcategory: "everyday",
    brand: "Nothing New",
    name: "Classic Low",
    image: img5,
    priceBand: "€€",
    criteria: ["recycled", "vegan", "materials", "certified"],
    materials: "100% recycled canvas, ocean plastic laces",
    certification: "Climate Neutral Certified",
    madeIn: "Vietnam",
    labor: "SA8000-certified factory",
    recyclable: "Take-back program at end of life",
    longevity: "2–3 years",
    whyChosen: "Every component recycled — even the box it arrives in.",
    brandUrl: "https://nothingnew.com",
  },
  {
    id: "flamingos-life-classic",
    subcategory: "everyday",
    brand: "Flamingos' Life",
    name: "Classic 70's Vegan",
    image: img3,
    priceBand: "€€",
    criteria: ["vegan", "eu", "recycled", "labor"],
    materials: "Recycled cotton, bio-cotton, cornstarch sole",
    certification: "PETA-approved Vegan",
    madeIn: "Spain",
    labor: "Small family workshop, La Rioja",
    recyclable: "Biodegradable outsole",
    longevity: "2–3 years",
    whyChosen: "A retro trainer made by hand in a workshop you could visit.",
    brandUrl: "https://flamingoslife.com",
  },
  {
    id: "veja-condor",
    subcategory: "active",
    brand: "Veja",
    name: "Condor 3 Runner",
    image: img7,
    priceBand: "€€€",
    criteria: ["materials", "labor", "certified", "longlasting"],
    materials: "Bio-based mesh, sugarcane midsole",
    certification: "B Corp · GRS recycled",
    madeIn: "Brazil",
    labor: "Fair-trade certified factory",
    recyclable: "Modular design, sole rebuildable",
    longevity: "600+ km",
    whyChosen: "A performance runner that doesn't hide its supply chain.",
    brandUrl: "https://veja-store.com",
  },
  {
    id: "yatay-model-one",
    subcategory: "everyday",
    brand: "Yatay",
    name: "Model One",
    image: img6,
    priceBand: "€€€",
    criteria: ["vegan", "eu", "materials", "certified"],
    materials: "Bio-based coated microfibre, apple-skin lining",
    certification: "PETA-approved · GRS",
    madeIn: "Italy",
    labor: "Family-run Marche atelier",
    recyclable: "Bio-based upper composts",
    longevity: "3–4 years",
    whyChosen: "The rare vegan high-top that actually looks like it belongs in Milan.",
    brandUrl: "https://yatay.it",
  },
  {
    id: "on-cloudneo",
    subcategory: "active",
    brand: "On",
    name: "Cloudneo Subscription Runner",
    image: img8,
    priceBand: "€€€",
    criteria: ["recycled", "materials", "longlasting", "certified"],
    materials: "Castor-bean bio-nylon, fully recyclable",
    certification: "Climate Neutral · GRS",
    madeIn: "Vietnam",
    labor: "SMETA-audited manufacturing",
    recyclable: "Return + fully recycled into next pair",
    longevity: "600 km, then recycled",
    whyChosen: "A running shoe you rent — and never throw away.",
    brandUrl: "https://on.com",
  },
];
