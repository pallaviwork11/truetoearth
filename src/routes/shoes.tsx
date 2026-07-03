import { createFileRoute } from "@tanstack/react-router";
import { ProductCard, type ProductCardProps } from "../components/ProductCard";
import img1 from "../assets/shoes-1.jpg";
import img2 from "../assets/shoes-2.jpg";
import img3 from "../assets/shoes-3.jpg";
import img4 from "../assets/shoes-4.jpg";
import img5 from "../assets/shoes-5.jpg";

export const Route = createFileRoute("/shoes")({
  head: () => ({
    meta: [
      { title: "Shoes — Ochre" },
      {
        name: "description",
        content:
          "Five genuinely better shoes — durable, ethically made, and worth resoling.",
      },
      { property: "og:title", content: "Shoes — Ochre" },
      {
        property: "og:description",
        content: "Hand-picked shoes that outlast their trend cycle.",
      },
    ],
  }),
  component: ShoesPage,
});

const products: ProductCardProps[] = [
  {
    image: img1,
    brand: "Veja",
    name: "Campo Chromefree Sneaker",
    priceBand: "€€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "✨ Best all-rounder", tone: "allrounder" },
    ],
    facts: {
      materials: "Chrome-free leather",
      certification: "B Corp",
      madeIn: "Brazil",
    },
    whyPicked:
      "The one white sneaker with a supply chain you can actually read — and a shape that survived four years of Fridays.",
    shopUrl: "https://example.com",
  },
  {
    image: img2,
    brand: "Grenson",
    name: "Peter Handmade Loafer",
    priceBand: "€€€",
    tags: [
      { label: "🤝 Best labor ethics", tone: "labor" },
      { label: "🌱 Best materials", tone: "materials" },
    ],
    facts: {
      materials: "Full-grain leather",
      certification: "LWG Gold tannery",
      madeIn: "England",
    },
    whyPicked:
      "Goodyear-welted so you can resole them for a decade — the opposite of a shoe you throw away in April.",
    shopUrl: "https://example.com",
  },
  {
    image: img3,
    brand: "Toms Alpargata",
    name: "Natural Hemp Espadrille",
    priceBand: "€",
    tags: [
      { label: "💰 Best value", tone: "value" },
      { label: "🌱 Best materials", tone: "materials" },
    ],
    facts: {
      materials: "Hemp, jute",
      certification: "Certified B",
      madeIn: "Spain",
    },
    whyPicked:
      "A summer shoe that's fully compostable when you're finally done with it — and costs less than a boozy lunch.",
    shopUrl: "https://example.com",
  },
  {
    image: img4,
    brand: "Nisolo",
    name: "Sarita Ankle Bootie",
    priceBand: "€€€",
    tags: [
      { label: "🤝 Best labor ethics", tone: "labor" },
      { label: "✨ Best all-rounder", tone: "allrounder" },
    ],
    facts: {
      materials: "Vegetable-tanned leather",
      certification: "Living wage certified",
      madeIn: "Peru",
    },
    whyPicked:
      "The rarest thing in leather: a bootie whose maker publishes exactly what the workshop pays, per pair.",
    shopUrl: "https://example.com",
  },
  {
    image: img5,
    brand: "Allbirds",
    name: "Tree Runner",
    priceBand: "€€",
    tags: [
      { label: "🌱 Best materials", tone: "materials" },
      { label: "💰 Best value", tone: "value" },
    ],
    facts: {
      materials: "Eucalyptus knit",
      certification: "FSC-certified",
      madeIn: "Vietnam",
    },
    whyPicked:
      "Not the greenest running shoe on earth, but the most honest one — and comfortable enough to actually run in.",
    shopUrl: "https://example.com",
  },
];

function ShoesPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-12">
        <div className="text-xs uppercase tracking-widest text-primary">
          Shoes · 5 picks
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Shoes worth resoling.
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          Five pairs chosen for how they're made — and how long they'll be
          worn.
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
