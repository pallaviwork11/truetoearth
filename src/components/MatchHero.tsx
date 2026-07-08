import { useEffect, useRef, useState } from "react";
import { Sparkles, RotateCcw, X, SlidersHorizontal } from "lucide-react";
import {
  WEIGHT_LABELS,
  allDimensions,
  totalWeight,
  type MatchConfig,
  type MatchState,
  type MatchWeight,
} from "../lib/brand-match";

interface Props<B extends { priceBand: any }> {
  config: MatchConfig<B>;
  state: MatchState;
  onChange: (next: MatchState) => void;
  onReset: () => void;
}

const STEPS: MatchWeight[] = [0, 1, 2, 3];

export function DimensionsGrid<B extends { priceBand: any }>({
  config,
  state,
  onChange,
  compact = false,
}: Omit<Props<B>, "onReset"> & { compact?: boolean }) {
  const dims = allDimensions(config);
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {dims.map((d) => {
        const w = state[d.key] ?? 0;
        return (
          <div key={d.key} className="w-full">
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <span className="font-serif text-[15px] leading-snug text-foreground">
                {d.label}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-foreground/45">
                {w > 0 ? WEIGHT_LABELS[w] : ""}
              </span>
            </div>
            <div
              role="radiogroup"
              aria-label={d.label}
              className="grid grid-cols-4 gap-1 rounded-full bg-accent/40 p-1 ring-1 ring-inset ring-border/50"
            >
              {STEPS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChange({ ...state, [d.key]: s })}
                  role="radio"
                  aria-checked={w === s}
                  aria-label={`${d.label}: ${WEIGHT_LABELS[s]}`}
                  className={`min-h-[44px] rounded-full px-1.5 text-[11px] font-medium leading-tight transition-all sm:px-2 sm:text-[13px] ${
                    w === s
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-foreground/65 hover:bg-accent/70 hover:text-foreground"
                  }`}
                >
                  {WEIGHT_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function MatchHero<B extends { priceBand: any }>({
  config,
  state,
  onChange,
  onReset,
}: Props<B>) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lock body scroll when the mobile sheet is open.
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  const active = totalWeight(state) > 0;

  return (
    <>
      {/* HERO — expanded by default */}
      <section
        ref={heroRef}
        className="mt-8 rounded-3xl border border-primary/20 bg-primary/5 p-6 shadow-soft md:p-8"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
          Find your match
        </div>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
          What matters most to you?
        </h2>
        <p className="mt-2 max-w-2xl font-serif italic text-foreground/70">
          Set your priorities and we'll rank these brands by fit for you.
        </p>

        <div className="mt-6">
          <DimensionsGrid config={config} state={state} onChange={onChange} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-foreground/60">
          <span className="italic">
            Matched to what you care about, not a ranking of brands.
          </span>
          {active && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-foreground/80 hover:bg-accent"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </section>

      {/* STICKY BAR — appears once hero is out of view */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-transform duration-200 ${
          heroVisible ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="pointer-events-auto border-b border-primary/20 bg-background/95 shadow-soft backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <span className="min-w-0 flex-1 truncate font-serif text-foreground">
              {active ? "Matched to your values" : "Find your match"}
            </span>
            {active && (
              <button
                type="button"
                onClick={onReset}
                className="hidden items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground/80 hover:bg-accent sm:inline-flex"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Adjust
            </button>
          </div>
        </div>
      </div>

      {/* ADJUST SHEET — bottom sheet on mobile, centered on desktop */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Adjust match priorities"
          onClick={() => setSheetOpen(false)}
        >
          <div className="absolute inset-0 bg-foreground/30 animate-fade-in" />
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full flex-col rounded-t-3xl border border-border bg-background shadow-lift animate-fade-in sm:max-w-2xl sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-border/60 px-6 py-4">
              <div className="min-w-0">
                <h3 className="font-serif text-2xl text-foreground">
                  What matters most?
                </h3>
                <p className="text-xs text-foreground/60">
                  Set your priorities and we'll re-rank the brands.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-foreground/70 hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <DimensionsGrid
                config={config}
                state={state}
                onChange={onChange}
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border/60 px-6 py-4">
              {active ? (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground/80 hover:bg-accent"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              ) : (
                <span className="text-xs italic text-foreground/50">
                  Matched to you, not a ranking.
                </span>
              )}
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground shadow-soft"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
