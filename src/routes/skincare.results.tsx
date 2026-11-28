import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Sparkles } from "lucide-react";
import { BrandListing } from "../components/BrandListing";
import {
  SKINCARE_BRANDS,
  SKINCARE_FILTERS,
  SKINCARE_MATCH,
  getSkincareBrandBadges,
} from "../data/skincare";
import { totalWeight, type MatchState } from "../lib/brand-match";
import { decodeMatch, encodeMatch } from "../lib/match-url";
import { canonical } from "../lib/seo";

const searchSchema = z.object({
  p: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/skincare/results")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Skincare matches — True to Earth" },
      {
        name: "description",
        content:
          "Skincare brands ranked by the priorities you set — with honest facts and earned badges, never scores.",
      },
      { property: "og:title", content: "Your skincare matches — True to Earth" },
      {
        property: "og:description",
        content:
          "Your skincare brand matches — ranked by what matters to you, filtered by formula, packaging, and ethics.",
      },
      { property: "og:url", content: canonical("/skincare/results") },
    ],
    links: [{ rel: "canonical", href: canonical("/skincare/results") }],
  }),
  component: SkincareResults,
});

function SkincareResults() {
  const { p } = Route.useSearch();
  const navigate = useNavigate();
  const [match, setMatch] = useState<MatchState>(() =>
    decodeMatch(p, SKINCARE_MATCH),
  );
  const hasPriorities = totalWeight(match) > 0;

  useEffect(() => {
    const encoded = encodeMatch(match);
    if (encoded === (p ?? "")) return;
    navigate({
      to: "/skincare/results",
      search: encoded ? { p: encoded } : {},
      replace: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
          Skincare · Step 2 of 2
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          {hasPriorities ? "Your sustainable skincare matches." : "Skincare, quietly considered."}
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          {hasPriorities
            ? "Ranked by the priorities you set — filter further if you like."
            : "Brands where the formula, the packaging and the ethics all hold up, each shown with the strengths they've earned."}
        </p>
        <p className="mt-2 text-xs text-foreground/50">
          <Link to="/skincare" className="underline underline-offset-4 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
            ← Back to priorities
          </Link>
        </p>
      </div>

      <BrandListing
        brands={SKINCARE_BRANDS}
        config={SKINCARE_FILTERS}
        matchConfig={SKINCARE_MATCH}
        match={match}
        onMatchChange={setMatch}
        detailTo="/skincare/$brand"
        getCardBadges={(b) => getSkincareBrandBadges(b)}
      />
    </div>
  );
}
