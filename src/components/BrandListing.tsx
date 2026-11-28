import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { MultiSelect } from "./MultiSelect";
import { BrandCardImage } from "./BrandCardImage";
import { MatchPanel } from "./MatchPanel";
import { MatchHero } from "./MatchHero";
import {
  PRICE_BANDS,
  countActive,
  deriveArrayOptions,
  makeEmpty,
  matchesBrand,
  type BrandFilterState,
  type FilterConfig,
  type PriceBand,
} from "../lib/brand-filters";
import {
  makeEmptyMatch,
  scoreBrand,
  totalWeight,
  type MatchConfig,
  type MatchState,
} from "../lib/brand-match";

type Brand = {
  id: string;
  name: string;
  tagline?: string;
  knownFor?: string;
  priceBand: PriceBand;
  image?: string;
};

export interface CardBadge {
  icon: string;
  label: string;
  description: string;
}

interface Props<B extends Brand> {
  brands: B[];
  config: FilterConfig<B>;
  detailTo: "/clothing/$brand" | "/skincare/$brand";
  // Legacy inline icon row (used by skincare). Optional.
  cardIcons?: { key: keyof B & string; icon: string; title: string }[];
  // Badge pills row (used by clothing). If provided, shown instead of cardIcons.
  getCardBadges?: (brand: B) => CardBadge[];
  // Optional personal-match config. When provided, a "Find your match" panel
  // is shown above the filter bar and ranks brands by fit for the user.
  matchConfig?: MatchConfig<B>;
  // When true, render Match as an expanded HERO section at the top of the
  // page with a sticky bar on scroll (used on /clothing single-page mode).
  matchHero?: boolean;
  // When true, DON'T render any match-editing UI here — the parent route
  // owns priority-setting (used on /clothing/results). Ranking still applies.
  hideMatchUI?: boolean;
  // Optional starting match state (used on /clothing/results, decoded from URL).
  initialMatch?: MatchState;
  // Optional controlled match state (parent owns updates for inline adjust).
  match?: MatchState;
  onMatchChange?: (next: MatchState) => void;
  // Slim summary rendered where the match UI would sit (e.g. "Ranked by
  // your priorities" + Adjust). Only shown when hideMatchUI is true.
  matchSummary?: React.ReactNode;
}

// Animated counter for "12 → 8".
function useAnimatedNumber(value: number) {
  const [display, setDisplay] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (display === value) return;
    from.current = display;
    const start = performance.now();
    const dur = 320;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = Math.round(from.current + (value - from.current) * eased);
      setDisplay(cur);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return display;
}

export function BrandListing<B extends Brand>({
  brands,
  config,
  detailTo,
  cardIcons,
  getCardBadges,
  matchConfig,
  matchHero,
  hideMatchUI,
  initialMatch,
  match: controlledMatch,
  onMatchChange,
  matchSummary,
}: Props<B>) {
  const [f, setF] = useState<BrandFilterState>(() => makeEmpty(config));
  const [internalMatch, setInternalMatch] = useState<MatchState>(() =>
    initialMatch ?? (matchConfig ? makeEmptyMatch(matchConfig) : {}),
  );
  const match = controlledMatch ?? internalMatch;
  const setMatch = onMatchChange ?? setInternalMatch;
  const matchActive = !!matchConfig && totalWeight(match) > 0;

  const filtered = useMemo(
    () => brands.filter((b) => matchesBrand(b, f, config)),
    [brands, f, config],
  );

  const scored = useMemo(() => {
    if (!matchConfig || !matchActive) {
      return filtered.map((b) => ({ brand: b, score: 0, topOn: [] as string[] }));
    }
    return filtered
      .map((b) => ({ brand: b, ...scoreBrand(b, match, matchConfig) }))
      .sort((a, b) => b.score - a.score);
  }, [filtered, match, matchConfig, matchActive]);

  const displayCount = useAnimatedNumber(filtered.length);


  function optionsFor(key: keyof B & string) {
    const all = deriveArrayOptions(brands, key);
    const baseline = brands.filter((b) => matchesBrand(b, f, config, key));
    return all.map((value) => {
      const count = baseline.filter((b) =>
        ((b as any)[key] as string[]).includes(value),
      ).length;
      return { value, label: value, count, disabled: count === 0 };
    });
  }

  const togglePrice = (v: PriceBand) =>
    setF((prev) => ({
      ...prev,
      price: prev.price.includes(v)
        ? prev.price.filter((x) => x !== v)
        : [...prev.price, v],
    }));

  const setArray = (key: string, next: string[]) =>
    setF((prev) => ({ ...prev, arrays: { ...prev.arrays, [key]: next } }));

  const toggleArrayValue = (key: string, v: string) =>
    setF((prev) => ({
      ...prev,
      arrays: {
        ...prev.arrays,
        [key]: prev.arrays[key].includes(v)
          ? prev.arrays[key].filter((x) => x !== v)
          : [...prev.arrays[key], v],
      },
    }));

  const setBool = (key: string, val: boolean) =>
    setF((prev) => ({ ...prev, bools: { ...prev.bools, [key]: val } }));

  const active = countActive(f);
  const clearAll = () => setF(makeEmpty(config));

  return (
    <div className="mt-6 space-y-6">
      {/* Match UI — hidden entirely when the parent route owns priorities. */}
      {!hideMatchUI && matchConfig && matchHero && (
        <MatchHero
          config={matchConfig}
          state={match}
          onChange={setMatch}
          onReset={() => setMatch(makeEmptyMatch(matchConfig))}
        />
      )}
      {!hideMatchUI && matchConfig && !matchHero && (
        <MatchPanel
          config={matchConfig}
          state={match}
          onChange={setMatch}
          onReset={() => setMatch(makeEmptyMatch(matchConfig))}
        />
      )}
      {hideMatchUI && matchSummary}



      {/* Filter bar */}
      <div>
        <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          What matters to you?
        </div>
        {/* Mobile: horizontal scroll (chips only, dropdowns open in portal/sheet).
            Desktop (md+): wraps to multiple rows so all filters are visible. */}
        <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:overflow-visible md:px-0">
          <div className="flex flex-nowrap items-center gap-2 pb-2 md:flex-wrap md:pb-0">
            {/* Price */}
            <div className="flex h-11 shrink-0 items-center gap-1 rounded-full border border-border bg-card p-1">
              {PRICE_BANDS.map((b) => {
                const on = f.price.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => togglePrice(b)}
                    className={`min-w-[44px] max-sm:min-h-11 rounded-full px-3 py-1.5 font-serif text-sm transition-all duration-200 ${
                      on
                        ? "scale-[1.03] bg-secondary text-secondary-foreground shadow-soft"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                    aria-pressed={on}
                  >
                    {b}
                  </button>
                );
              })}
            </div>

            {/* Array multi-selects */}
            {config.arrayFacets.map((facet) => (
              <MultiSelect
                key={facet.key}
                label={facet.label}
                selected={f.arrays[facet.key] ?? []}
                options={optionsFor(facet.key)}
                onChange={(next) => setArray(facet.key, next)}
              />
            ))}

            {/* Boolean value chips */}
            {config.boolFacets.map((b) => {
              const on = !!f.bools[b.key];
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBool(b.key, !on)}
                  className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm transition-all duration-200 ${
                    on
                      ? "scale-[1.03] bg-primary text-primary-foreground shadow-soft"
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
      </div>

      {/* Count + active pills */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-foreground/70">
          <span
            key={filtered.length}
            className="inline-block tabular-nums animate-fade-in"
          >
            {displayCount}
          </span>{" "}
          {filtered.length === 1 ? "result" : "results"}
        </span>
        {matchActive && (
          <>
            <span className="text-border">·</span>
            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs text-foreground/80 ring-1 ring-inset ring-primary/30">
              Ranked by your match
            </span>
          </>
        )}
        {active > 0 && (
          <>
            <span className="text-border">·</span>
            {f.price.map((v) => (
              <Pill key={"p" + v} onRemove={() => togglePrice(v as PriceBand)}>
                {v}
              </Pill>
            ))}
            {config.arrayFacets.flatMap((facet) =>
              (f.arrays[facet.key] ?? []).map((v) => (
                <Pill
                  key={facet.key + v}
                  onRemove={() => toggleArrayValue(facet.key, v)}
                >
                  {v}
                </Pill>
              )),
            )}
            {config.boolFacets
              .filter((b) => f.bools[b.key])
              .map((b) => (
                <Pill key={b.key} onRemove={() => setBool(b.key, false)}>
                  {b.icon} {b.label}
                </Pill>
              ))}
            <button
              onClick={clearAll}
              className="ml-1 text-xs text-primary underline underline-offset-4"
            >
              Clear all
            </button>
          </>
        )}
      </div>

      {/* Grid */}
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {scored.map(({ brand: b, score, topOn }) => (
          <Link
            key={b.id}
            to={detailTo}
            params={{ brand: b.id }}
            className="shadow-soft group flex flex-col overflow-hidden rounded-2xl bg-card transition-all duration-300 animate-fade-in hover:-translate-y-1.5 hover:shadow-lift"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <BrandCardImage brandName={b.name} image={b.image} />
              {matchActive && score > 0 && (
                <div className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow-soft">
                  {score}% match
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                <div className="min-w-0">
                  <div className="truncate font-serif text-xl text-foreground">
                    {b.name}
                  </div>
                  {(b.knownFor || b.tagline) && (
                    <div className="mt-1 line-clamp-2 text-sm text-foreground/70">
                      {b.knownFor ? (
                        <span>
                          <span className="text-muted-foreground">Known for </span>
                          {b.knownFor}
                        </span>
                      ) : (
                        b.tagline
                      )}
                    </div>
                  )}
                </div>
                <div className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-serif text-sm text-foreground/80">
                  {b.priceBand}
                </div>
              </div>
              {matchActive && topOn.length > 0 && (
                <div className="mt-2 truncate text-xs text-primary/80">
                  Top on: {topOn.join(", ")}
                </div>
              )}
              {getCardBadges ? (
                <BadgeRow badges={getCardBadges(b)} max={4} />
              ) : cardIcons ? (
                <div className="mt-3 flex flex-wrap gap-1.5 text-base leading-none">
                  {cardIcons
                    .filter((c) => (b as any)[c.key])
                    .map((c) => (
                      <span key={c.key} title={c.title}>
                        {c.icon}
                      </span>
                    ))}
                </div>
              ) : null}
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border/70 p-10 text-center animate-fade-in">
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


// Small earned-distinction pill. Uses native title tooltip so it works on
// touch (long-press) and doesn't require extra JS.
export function BrandBadge({
  badge,
  size = "sm",
}: {
  badge: CardBadge;
  size?: "sm" | "md";
}) {
  const pad = size === "md" ? "px-3 py-1 text-xs" : "px-2.5 py-0.5 text-[11px]";
  return (
    <span
      title={badge.description}
      className={`inline-flex items-center gap-1 rounded-full bg-secondary/60 ${pad} font-medium text-secondary-foreground ring-1 ring-inset ring-primary/15 transition-colors hover:bg-secondary`}
    >
      <span aria-hidden="true" className="text-sm leading-none">
        {badge.icon}
      </span>
      <span className="whitespace-nowrap">{badge.label}</span>
    </span>
  );
}

function BadgeRow({ badges, max }: { badges: CardBadge[]; max: number }) {
  if (!badges.length) return null;
  const shown = badges.slice(0, max);
  const extra = badges.length - shown.length;
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {shown.map((b) => (
        <BrandBadge key={b.label} badge={b} />
      ))}
      {extra > 0 && (
        <span
          title={badges
            .slice(max)
            .map((b) => `${b.icon} ${b.label}`)
            .join(" · ")}
          className="inline-flex items-center rounded-full bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground/70"
        >
          +{extra}
        </span>
      )}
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
      className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs text-foreground/80 ring-1 ring-inset ring-primary/30 transition-all duration-200 animate-fade-in hover:bg-primary/25 hover:scale-105"
    >
      {children}
      <X className="h-3 w-3" />
    </button>
  );
}
