import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Shirt, SlidersHorizontal, Sparkles, RotateCcw, ChevronDown } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import { DimensionsGrid } from "../components/MatchHero";
import {
  CLOTHING_BRANDS,
  CLOTHING_FILTERS,
  CLOTHING_MATCH,
  getClothingBrandBadges,
} from "../data/clothing";
import { makeEmptyMatch, totalWeight, type MatchState } from "../lib/brand-match";
import { decodeMatch, encodeMatch } from "../lib/match-url";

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
  const navigate = useNavigate();
  const [match, setMatch] = useState<MatchState>(() =>
    decodeMatch(p, CLOTHING_MATCH),
  );
  const [adjustOpen, setAdjustOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasPriorities = totalWeight(match) > 0;

  // Keep URL in sync with current selections (so refresh / share preserves state).
  useEffect(() => {
    const encoded = encodeMatch(match);
    if (encoded === (p ?? "")) return;
    navigate({
      to: "/clothing/results",
      search: encoded ? { p: encoded } : {},
      replace: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match]);

  const summary = (
    <div className="space-y-0">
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
                <button
                  type="button"
                  onClick={() => setAdjustOpen(true)}
                  className="underline underline-offset-4 text-primary hover:opacity-80"
                >
                  Set your priorities
                </button>{" "}
                to rank by fit.
              </>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasPriorities && (
            <button
              type="button"
              onClick={() => setMatch(makeEmptyMatch(CLOTHING_MATCH))}
              className="hidden items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground/80 hover:bg-accent sm:inline-flex"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => setAdjustOpen((v) => !v)}
            aria-expanded={adjustOpen}
            aria-controls="adjust-priorities-panel"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {adjustOpen ? "Done" : hasPriorities ? "Adjust priorities" : "Set priorities"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${adjustOpen ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Inline expanding panel — smooth height animation, stays on page. */}
      <div
        id="adjust-priorities-panel"
        style={{
          maxHeight: adjustOpen ? (panelRef.current?.scrollHeight ?? 800) + "px" : "0px",
        }}
        className="overflow-hidden transition-[max-height] duration-300 ease-out"
      >
        <div
          ref={panelRef}
          className="mt-2 rounded-2xl border border-primary/15 bg-card/60 p-4 shadow-soft sm:p-5"
        >
          <div className="mx-auto max-w-xl">
            <DimensionsGrid
              config={CLOTHING_MATCH}
              state={match}
              onChange={setMatch}
              compact
            />
            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-foreground/60">
              <span className="italic">Ranking updates live below.</span>
              <div className="flex items-center gap-2">
                {hasPriorities && (
                  <button
                    type="button"
                    onClick={() => setMatch(makeEmptyMatch(CLOTHING_MATCH))}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-foreground/80 hover:bg-accent"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAdjustOpen(false)}
                  className="rounded-full bg-primary px-4 py-1.5 text-primary-foreground shadow-soft"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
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
        <p className="mt-2 text-xs text-foreground/50">
          <Link to="/clothing" className="underline underline-offset-4">
            ← Back to priorities
          </Link>
        </p>
      </div>

      <BrandListing
        brands={CLOTHING_BRANDS}
        config={CLOTHING_FILTERS}
        matchConfig={CLOTHING_MATCH}
        match={match}
        onMatchChange={setMatch}
        hideMatchUI
        matchSummary={summary}
        detailTo="/clothing/$brand"
        getCardBadges={(b) => getClothingBrandBadges(b)}
      />
    </div>
  );
}
