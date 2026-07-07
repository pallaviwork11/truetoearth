import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import { SKINCARE_BRANDS, SKINCARE_FILTERS } from "../data/skincare";

export const Route = createFileRoute("/skincare/")({
  head: () => ({
    meta: [
      { title: "Skincare — The Better Choice" },
      {
        name: "description",
        content:
          "Genuinely sustainable skincare brands — filter by certification, packaging, and the values you care about.",
      },
      { property: "og:title", content: "Skincare — The Better Choice" },
      {
        property: "og:description",
        content: "Ten skincare brands worth using, filtered by what matters to you.",
      },
    ],
  }),
  component: SkincarePage,
});

function SkincarePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
          Skincare
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          Skincare, quietly considered.
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          Ten brands where the formula, the packaging and the ethics all
          hold up — filter by what matters most to you.
        </p>
      </div>

      <BrandListing
        brands={SKINCARE_BRANDS}
        config={SKINCARE_FILTERS}
        detailTo="/skincare/$brand"
        cardIcons={[
          { key: "refillable", icon: "♻️", title: "Refillable" },
          { key: "plasticFree", icon: "🚫", title: "Plastic-free" },
          { key: "crueltyFree", icon: "🐰", title: "Cruelty-free" },
          { key: "vegan", icon: "🌱", title: "Vegan" },
          { key: "carbonNeutral", icon: "🌍", title: "Carbon-neutral" },
        ]}
      />
    </div>
  );
}
