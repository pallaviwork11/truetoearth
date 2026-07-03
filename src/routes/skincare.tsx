import { createFileRoute } from "@tanstack/react-router";
import { ProductCard, type ProductCardProps } from "../components/ProductCard";
import img1 from "../assets/skincare-1.jpg";
import img2 from "../assets/skincare-2.jpg";
import img3 from "../assets/skincare-3.jpg";
import img4 from "../assets/skincare-4.jpg";
import img5 from "../assets/skincare-5.jpg";

export const Route = createFileRoute("/skincare")({
  head: () => ({
    meta: [
      { title: "Skincare — Ochre" },
      {
        name: "description",
        content:
          "Five genuinely better skincare picks — compared honestly on materials, certifications and ethics.",
      },
      { property: "og:title", content: "Skincare — Ochre" },
      {
        property: "og:description",
        content: "Hand-picked skincare swaps that quietly outperform the mainstream.",
      },
    ],
  }),
  component: SkincarePage,
});

const products: ProductCardProps[] = [
  {
    image: img1,
    brand: "Maapilim",
    name: "Mediterranean Cleansing Bar",
    priceBand: "€€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "✨ Best all-rounder", tone: "allrounder" },
    ],
    facts: {
      materials: "Olive oil, sea salt",
      certification: "Cruelty-free",
      madeIn: "Israel",
    },
    whyPicked:
      "A single bar that replaces three plastic bottles, and somehow still feels like a small luxury each morning.",
    shopUrl: "https://example.com",
  },
  {
    image: img2,
    brand: "Fable & Mane",
    name: "Botanical Face Serum",
    priceBand: "€€€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "🤝 Best labor ethics", tone: "labor" },
    ],
    facts: {
      materials: "Cold-pressed rosehip",
      certification: "COSMOS Organic",
      madeIn: "Portugal",
    },
    whyPicked:
      "The ingredient list is short, the sourcing is public, and the amber glass genuinely gets refilled — not just photographed.",
    shopUrl: "https://example.com",
  },
  {
    image: img3,
    brand: "Weleda",
    name: "Skin Food Rich Cream",
    priceBand: "€",
    tags: [
      { label: "💰 Best value", tone: "value" },
      { label: "✨ Best all-rounder", tone: "allrounder" },
    ],
    facts: {
      materials: "Beeswax, pansy extract",
      certification: "NATRUE",
      madeIn: "Germany",
    },
    whyPicked:
      "A hundred-year-old formula that a dermatologist still recommends over half the things launched last week.",
    shopUrl: "https://example.com",
  },
  {
    image: img4,
    brand: "Ethique",
    name: "Bliss Bar Face Cleanser",
    priceBand: "€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "💰 Best value", tone: "value" },
    ],
    facts: {
      materials: "Coconut, cocoa butter",
      certification: "B Corp",
      madeIn: "New Zealand",
    },
    whyPicked:
      "Zero plastic, honestly zero — and it lathers like it doesn't know it's supposed to be worthy.",
    shopUrl: "https://example.com",
  },
  {
    image: img5,
    brand: "Susanne Kaufmann",
    name: "Nurturing Body Oil",
    priceBand: "€€€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "🤝 Best labor ethics", tone: "labor" },
    ],
    facts: {
      materials: "Alpine botanicals",
      certification: "Vegan",
      madeIn: "Austria",
    },
    whyPicked:
      "Made in a small Bregenzerwald workshop where the whole supply chain fits on one page — and it still smells like a spa in the Alps.",
    shopUrl: "https://example.com",
  },
];

function SkincarePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-12">
        <div className="text-xs uppercase tracking-widest text-primary">
          Skincare · 5 picks
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Cleaner routines, without the theatre.
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          Five things worth putting on your skin — chosen for what's in them,
          who made them, and how long they last.
        </p>
      </div>

      <div className="space-y-8">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </div>
  );
}
