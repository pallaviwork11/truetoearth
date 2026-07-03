import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import {
  PRODUCTS,
  PRICE_BANDS,
  SUBCATEGORIES,
  getSubcategory,
  type PriceBand,
} from "../data/footwear";
import {
  ARRAY_FACETS,
  BOOLEAN_FACETS,
  EMPTY_FILTERS,
  countActive,
  deriveOptions,
  matches,
  type ArrayFacetKey,
  type BooleanFacetKey,
  type FilterState,
} from "../lib/filters";
import { MultiSelect } from "../components/MultiSelect";

export const Route = createFileRoute("/footwear/$subcategory/")({
  loader: ({ params }) => {
    const sub = getSubcategory(params.subcategory);
    if (!sub) throw notFound();
    return { sub };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.sub.label} — The Better Choice`,
          },
          {
            name: "description",
            content: `Genuinely sustainable ${loaderData.sub.label.toLowerCase()} — filter by what matters to you.`,
          },
          {
            property: "og:title",
            content: `${loaderData.sub.label} — The Better Choice`,
          },
        ]
      : [{ title: "Not found — The Better Choice" }],
  }),
  component: SubcategoryPage,
});

function SubcategoryPage() {
  const { sub } = Route.useLoaderData();
  const [f, setF] = useState<FilterState>(EMPTY_FILTERS);

  const inSub = useMemo(
    () => PRODUCTS.filter((p) => p.subcategory === sub.id),
    [sub.id],
  );

  const filtered = useMemo(
    () => inSub.filter((p) => matches(p, f)),
    [inSub, f],
  );

  // Derived dropdown options with per-option counts + disabled state.
  function optionsFor(key: ArrayFacetKey) {
    const all = deriveOptions(inSub, key);
    const baseline = inSub.filter((p) => matches(p, f, key));
    return all.map((value) => {
      const count = baseline.filter((p) => p[key].includes(value)).length;
      return {
        value,
        label: value,
        count,
        disabled: count === 0,
      };
    });
  }

  const update = (patch: Partial<FilterState>) =>
    setF((prev) => ({ ...prev, ...patch }));

  const toggleArr = <K extends "price" | "materials" | "certifications" | "madeIn">(
    key: K,
    value: string,
  ) => {
    setF((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  const active = countActive(f);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <Link
        to="/footwear"
        className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All footwear
      </Link>

      <div className="mt-5 max-w-2xl">
        <div className="text-xs uppercase tracking-widest text-primary">
          Footwear
        </div>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          {sub.label}
        </h1>
        <p className="mt-3 font-serif text-lg italic text-foreground/75">
          {sub.blurb}
        </p>
      </div>

      {/* Sub-category tabs (horizontal scroll on mobile) */}
      <div className="mt-8 -mx-6 overflow-x-auto px-6">
        <div className="flex gap-2 border-b border-border/60">
          {SUBCATEGORIES.map((s) => {
            const active = s.id === sub.id;
            return (
              <Link
                key={s.id}
                to="/footwear/$subcategory"
                params={{ subcategory: s.id }}
                className={`shrink-0 rounded-t-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/70 hover:bg-accent/60 hover:text-foreground"
                }`}
              >
                {s.label}
              </Link>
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
          <div className="flex flex-nowrap items-center gap-2 pb-2 md:flex-wrap">
            {/* Price toggle group */}
            <div className="flex h-11 shrink-0 items-center gap-1 rounded-full border border-border bg-card p-1">
              {PRICE_BANDS.map((b) => {
                const on = f.price.includes(b);
                return (
                  <button
                    key={b}
                    onClick={() => toggleArr("price", b)}
                    className={`min-w-[44px] rounded-full px-3 py-1.5 font-serif text-sm transition-colors ${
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

            {/* Array multi-select dropdowns */}
            {ARRAY_FACETS.map((facet) => (
              <MultiSelect
                key={facet.key}
                label={facet.label}
                selected={f[facet.key]}
                options={optionsFor(facet.key)}
                onChange={(next) => update({ [facet.key]: next } as Partial<FilterState>)}
                quickOption={
                  facet.quickOption
                    ? {
                        label: facet.quickOption.label,
                        active: f.euOnly,
                        onToggle: () => update({ euOnly: !f.euOnly }),
                      }
                    : undefined
                }
              />
            ))}

            {/* Boolean value toggles */}
            {BOOLEAN_FACETS.map((b) => {
              const on = f[b.key as BooleanFacetKey] as boolean;
              return (
                <button
                  key={b.key}
                  onClick={() => update({ [b.key]: !on } as Partial<FilterState>)}
                  className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm transition-all ${
                    on
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-accent/60 text-foreground/80 hover:bg-accent"
                  }`}
                  aria-pressed={on}
                >
                  <span>{b.icon}</span>
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result count + active pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-foreground/70">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </span>
          {active > 0 && (
            <>
              <span className="text-border">·</span>
              {f.price.map((v) => (
                <Pill key={"p" + v} onRemove={() => toggleArr("price", v as PriceBand)}>
                  {v}
                </Pill>
              ))}
              {(["materials", "certifications", "madeIn"] as const).flatMap((k) =>
                f[k].map((v) => (
                  <Pill key={k + v} onRemove={() => toggleArr(k, v)}>
                    {v}
                  </Pill>
                )),
              )}
              {f.euOnly && (
                <Pill onRemove={() => update({ euOnly: false })}>Made in EU</Pill>
              )}
              {BOOLEAN_FACETS.filter((b) => f[b.key as BooleanFacetKey]).map((b) => (
                <Pill
                  key={b.key}
                  onRemove={() => update({ [b.key]: false } as Partial<FilterState>)}
                >
                  {b.icon} {b.label}
                </Pill>
              ))}
              <button
                onClick={() => setF(EMPTY_FILTERS)}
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
        {filtered.map((p) => {
          const iconsMet: string[] = [];
          if (p.vegan) iconsMet.push("🐰");
          if (p.fairLabor) iconsMet.push("🤝");
          if (p.recycled) iconsMet.push("♻️");
          if (p.longLasting) iconsMet.push("⏳");
          if (p.euMade) iconsMet.push("📍");
          return (
            <Link
              key={p.id}
              to="/footwear/$subcategory/$product"
              params={{ subcategory: sub.id, product: p.id }}
              className="shadow-soft group flex flex-col overflow-hidden rounded-2xl bg-card transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={`${p.brand} ${p.name}`}
                  loading="lazy"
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
                <div className="mt-3 flex flex-wrap gap-1.5 text-base leading-none">
                  {iconsMet.map((i, idx) => (
                    <span key={idx}>{i}</span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border/70 p-10 text-center">
            <p className="font-serif text-lg italic text-foreground/70">
              Nothing matches all of those, yet.
            </p>
            <button
              onClick={() => setF(EMPTY_FILTERS)}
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

function Pill({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <button
      onClick={onRemove}
      className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs text-foreground/80 ring-1 ring-inset ring-primary/30 hover:bg-primary/25"
    >
      {children}
      <X className="h-3 w-3" />
    </button>
  );
}
