import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useState } from "react";
import { Shirt, ArrowRight, RotateCcw } from "lucide-react";
import { DimensionsGrid } from "../components/MatchHero";
import { CLOTHING_MATCH } from "../data/clothing";
import {
  makeEmptyMatch,
  totalWeight,
  type MatchState,
} from "../lib/brand-match";
import { decodeMatch, encodeMatch } from "../lib/match-url";
import { canonical } from "../lib/seo";

const searchSchema = z.object({
  p: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/clothing/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Clothing — What matters most to you? — True to Earth" },
      {
        name: "description",
        content:
          "Set the priorities you care about — fair labour, materials, transparency, price — and we'll rank clothing brands by fit for you.",
      },
      {
        property: "og:title",
        content: "Sustainable clothing brands — True to Earth",
      },
      {
        property: "og:description",
        content:
          "A two-step way to find clothing brands: tell us your priorities, then see the matches, backed by honest facts.",
      },
      { property: "og:url", content: canonical("/clothing") },
    ],
    links: [{ rel: "canonical", href: canonical("/clothing") }],
  }),
  component: ClothingPriorities,
});

function ClothingPriorities() {
  const { p } = Route.useSearch();
  const navigate = useNavigate();
  const [match, setMatch] = useState<MatchState>(() =>
    decodeMatch(p, CLOTHING_MATCH),
  );
  const active = totalWeight(match) > 0;

  const goToResults = (withPriorities: boolean) => {
    const encoded = withPriorities ? encodeMatch(match) : "";
    navigate({
      to: "/clothing/results",
      search: encoded ? { p: encoded } : {},
    });
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
        <Shirt className="h-4 w-4" strokeWidth={1.5} />
        Clothing · Step 1 of 2
      </div>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
        What matters most to you?
      </h1>
      <p className="mt-3 max-w-2xl font-serif text-lg italic text-foreground/75">
        Set your priorities and we'll rank these brands by fit for you.
      </p>

      <div className="mt-8 rounded-3xl border border-primary/20 bg-primary/5 p-5 shadow-soft md:p-7">
        <DimensionsGrid
          config={CLOTHING_MATCH}
          state={match}
          onChange={setMatch}
        />
        <div className="mt-5 flex items-center justify-between text-xs text-foreground/60">
          <span className="italic">
            Matched to what you care about, not a ranking of brands.
          </span>
          {active && (
            <button
              type="button"
              onClick={() => setMatch(makeEmptyMatch(CLOTHING_MATCH))}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-foreground/80 hover:bg-accent"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => goToResults(true)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-serif text-base text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] sm:w-auto"
        >
          See my matches
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => goToResults(false)}
          className="text-sm text-foreground/60 underline underline-offset-4 hover:text-foreground max-sm:min-h-11"
        >
          Skip — just browse
        </button>
      </div>

      <p className="mt-10 text-xs text-foreground/50">
        <Link to="/" className="underline underline-offset-4 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}
