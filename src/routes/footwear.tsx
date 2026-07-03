import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  PRODUCTS,
  CRITERIA,
  SUBCATEGORIES,
  type Criterion,
  type PriceBand,
  type SubCategory,
} from "../data/footwear";

export const Route = createFileRoute("/footwear")({
  head: () => ({
    meta: [
      { title: "Footwear — The Better Choice" },
      {
        name: "description",
        content:
          "Genuinely sustainable sneakers, runners and loafers — filter by what matters to you.",
      },
      { property: "og:title", content: "Footwear — The Better Choice" },
      {
        property: "og:description",
        content:
          "Curated sustainable footwear, filtered by materials, labor, certifications and more.",
      },
    ],
  }),
  component: FootwearPage,
});

const PRICE_BANDS: PriceBand[] = ["€", "€€", "€€€"];

function FootwearPage() {
  const [sub, setSub] = useState<SubCategory>("everyday");
  const [prices, setPrices] = useState<PriceBand[]>([]);
  const [selected, setSelected] = useState<Criterion[]>([]);

  const filtered = useMemo(() => {
    const inSub = PRODUCTS.filter((p) => p.subcategory === sub);
    const inPrice =
      prices.length === 0 ? inSub : inSub.filter((p) => prices.includes(p.priceBand));
    const scored = inPrice.map((p) => ({
      p,
      score: selected.filter((c) => p.criteria.includes(c)).length,
    }));
    const filteredList =
      selected.length === 0
        ? scored
        : scored.filter((s) => s.score > 0);
    filteredList.sort((a, b) => b.score - a.score);
    return filteredList.map((s) => s.p);
  }, [sub, prices, selected]);

  function toggleCriterion(c: Criterion) {
    setSelected((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
  }
  function togglePrice(b: PriceBand) {
    setPrices((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b],
    );
  }
  function clearAll() {
    setPrices([]);
    setSelected([]);
  }

  const hasFilters = prices.length > 0 || selected.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="mb-8 max-w-2xl">
        <div className="text-xs uppercase tracking-widest text-primary">
          Footwear
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Shoes worth wearing out.
        </h1>
        <p className="mt-4 font-serif text-lg italic text-foreground/75">
          Filter by what matters most to you — we'll surface the closest
          match first.
        </p>
      </div>

      {/* Sub-category tabs */}
      <div className="-mx-6 overflow-x-auto px-6">
        <div className="flex gap-2 border-b border-border/60 pb-0">
          {SUBCATEGORIES.map((s) => {
            const active = s.id === sub;
            return (
              <button
                key={s.id}
                onClick={() => setSub(s.id)}
                className={`shrink-0 rounded-t-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/70 hover:bg-accent/60 hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter bar */}
      <div className="mt-6">
        <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          What matters to you?
        </div>
        <div className="-mx-6 overflow-x-auto px-6">
          <div className="flex flex-nowrap items-center gap-2 pb-1 md:flex-wrap">
            {/* Price toggle */}
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-card p-1">
              {PRICE_BANDS.map((b) => {
                const on = prices.includes(b);
                return (
                  <button
                    key={b}
                    onClick={() => togglePrice(b)}
                    className={`rounded-full px-3 py-1 font-serif text-sm transition-colors ${
                      on
                        ? "bg-secondary text-secondary-foreground"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                    aria-pressed={on}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
            {CRITERIA.map((c) => {
              const on = selected.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggleCriterion(c.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-all ${
                    on
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-accent/60 text-foreground/80 hover:bg-accent"
                  }`}
                  aria-pressed={on}
                >
                  <span className="mr-1.5">{c.icon}</span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected pills + counter */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-foreground/70">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </span>
          {hasFilters && (
            <>
              <span className="text-border">·</span>
              {prices.map((b) => (
                <button
                  key={b}
                  onClick={() => togglePrice(b)}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary/15 px-3 py-1 text-xs text-foreground/80 ring-1 ring-inset ring-secondary/30 hover:bg-secondary/25"
                >
                  {b}
                  <X className="h-3 w-3" />
                </button>
              ))}
              {selected.map((id) => {
                const c = CRITERIA.find((x) => x.id === id)!;
                return (
                  <button
                    key={id}
                    onClick={() => toggleCriterion(id)}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs text-foreground/80 ring-1 ring-inset ring-primary/30 hover:bg-primary/25"
                  >
                    <span>{c.icon}</span>
                    {c.label}
                    <X className="h-3 w-3" />
                  </button>
                );
              })}
              <button
                onClick={clearAll}
                className="ml-1 text-xs text-primary underline underline-offset-4"
              >
                Clear all
              </button>
            </>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p.id}
            to="/footwear/$productId"
            params={{ productId: p.id }}
            className="shadow-soft group flex flex-col overflow-hidden rounded-2xl bg-card transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="overflow-hidden bg-muted">
              <img
                src={p.image}
                alt={`${p.brand} ${p.name}`}
                loading="lazy"
                width={1024}
                height={1024}
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {p.brand}
                  </div>
                  <div className="mt-0.5 truncate font-serif text-lg text-foreground">
                    {p.name}
                  </div>
                </div>
                <div className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-serif text-sm text-foreground/80">
                  {p.priceBand}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.criteria.map((cid) => {
                  const c = CRITERIA.find((x) => x.id === cid)!;
                  return (
                    <span
                      key={cid}
                      title={c.label}
                      className="text-base leading-none"
                      aria-label={c.label}
                    >
                      {c.icon}
                    </span>
                  );
                })}
              </div>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border/70 p-10 text-center">
            <p className="font-serif text-lg italic text-foreground/70">
              Nothing matches all of those, yet.
            </p>
            <button
              onClick={clearAll}
              className="mt-4 text-sm text-primary underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
