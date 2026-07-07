import { createFileRoute } from "@tanstack/react-router";
import { Shirt } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import {
  CLOTHING_BRANDS,
  CLOTHING_FILTERS,
  CLOTHING_MATCH,
  getClothingBrandBadges,
} from "../data/clothing";

export const Route = createFileRoute("/clothing/")({
  head: () => ({
    meta: [
      { title: "Clothing — The Better Choice" },
      {
        name: "description",
        content:
          "Genuinely sustainable clothing brands — filter by materials, certifications, and the strengths you care about.",
      },
      { property: "og:title", content: "Clothing — The Better Choice" },
      {
        property: "og:description",
        content:
          "Ten clothing brands worth wearing, presented with earned strengths and honest facts.",
      },
    ],
  }),
  component: ClothingPage,
});

function ClothingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Shirt className="h-4 w-4" strokeWidth={1.5} />
          Clothing
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          Wardrobes worth building.
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          Ten brands doing the hard, honest work — each shown with the
          strengths they've earned, never scored or ranked against each other.
        </p>
      </div>

      <BrandListing
        brands={CLOTHING_BRANDS}
        config={CLOTHING_FILTERS}
        matchConfig={CLOTHING_MATCH}
        matchHero
        detailTo="/clothing/$brand"
        getCardBadges={(b) => getClothingBrandBadges(b)}
      />
    </div>
  );
}
