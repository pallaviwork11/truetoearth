import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Shirt, SlidersHorizontal, Sparkles } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import {
  CLOTHING_BRANDS,
  CLOTHING_FILTERS,
  CLOTHING_MATCH,
  getClothingBrandBadges,
} from "../data/clothing";
import { totalWeight } from "../lib/brand-match";
import { decodeMatch } from "../lib/match-url";

const searchSchema = z.object({
  p: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/clothing/results")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Clothing matches — The Better Choice" },
      {
        name: "description",
        content:
          "Clothing brands ranked by the priorities you set — with honest facts and earned badges, never scores.",
      },
      { property: "og:title", content: "Clothing matches — The Better Choice" },
      {
        property: "og:description",
        content:
          "Your clothing brand matches — ranked by what matters to you, filtered by materials, certifications, and origin.",
      },
    ],
  }),
  component: ClothingResults,
});

function ClothingResults() {
  const { p } = Route.useSearch();
  const initialMatch = decodeMatch(p, CLOTHING_MATCH);
  const hasPriorities = totalWeight(initialMatch) > 0;

  // Preserve the current selection when the user goes back to adjust.
  const adjustSearch = p ? { p } : {};

  const summary = (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 shadow-soft">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
        </span>
        <span className="min-w-0 font-serif text-foreground">
          {hasPriorities ? (
            <>
              Ranked by your priorities
              <span className="ml-2 hidden text-xs italic text-foreground/60 sm:inline">
                Matched to you, not a ranking of brands.
              </span>
            </>
          ) : (
            <>
              Curated order.{" "}
              <Link
                to="/clothing"
                className="underline underline-offset-4 text-primary hover:opacity-80"
              >
                Set your priorities
              </Link>{" "}
              to rank by fit.
            </>
          )}
        </span>
      </div>
      {hasPriorities && (
        <Link
          to="/clothing"
          search={adjustSearch}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Adjust priorities
        </Link>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Shirt className="h-4 w-4" strokeWidth={1.5} />
          Clothing · Step 2 of 2
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          {hasPriorities ? "Your matches." : "Wardrobes worth building."}
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          {hasPriorities
            ? "Ranked by the priorities you set — filter further if you like."
            : "Ten brands doing the hard, honest work — each shown with the strengths they've earned."}
        </p>
      </div>

      <BrandListing
        brands={CLOTHING_BRANDS}
        config={CLOTHING_FILTERS}
        matchConfig={CLOTHING_MATCH}
        initialMatch={initialMatch}
        hideMatchUI
        matchSummary={summary}
        detailTo="/clothing/$brand"
        getCardBadges={(b) => getClothingBrandBadges(b)}
      />
    </div>
  );
}
