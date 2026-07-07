import { createFileRoute } from "@tanstack/react-router";
import { Shirt } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import { CLOTHING_BRANDS, CLOTHING_FILTERS } from "../data/clothing";

export const Route = createFileRoute("/clothing/")({
  head: () => ({
    meta: [
      { title: "Clothing — The Better Choice" },
      {
        name: "description",
        content:
          "Genuinely sustainable clothing brands — filter by materials, certifications, and the values you care about.",
      },
      { property: "og:title", content: "Clothing — The Better Choice" },
      {
        property: "og:description",
        content: "Ten clothing brands worth wearing, filtered by what matters to you.",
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
          Ten brands doing the hard, honest work — filter by material,
          certification and the values that matter most to you.
        </p>
      </div>

      <BrandListing
        brands={CLOTHING_BRANDS}
        config={CLOTHING_FILTERS}
        detailTo="/clothing/$brand"
        cardIcons={[
          { key: "hasMaterialInnovation", icon: "🌱", title: "Material innovation" },
          { key: "fairLabor", icon: "🤝", title: "Fair labor" },
          { key: "recycled", icon: "♻️", title: "Recycled" },
          { key: "veganOptions", icon: "🐰", title: "Vegan options" },
        ]}
      />
    </div>
  );
}
