import { useState } from "react";
import { Sparkles, ChevronDown, RotateCcw } from "lucide-react";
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

export function MatchPanel<B extends { priceBand: any }>({
  config,
  state,
  onChange,
  onReset,
}: Props<B>) {
  const [open, setOpen] = useState(false);
  const dims = allDimensions(config);
  const active = totalWeight(state) > 0;

  const setWeight = (key: string, w: MatchWeight) =>
    onChange({ ...state, [key]: w });

  return (
    <div className="rounded-2xl border border-primary/20 bg-primary/5 shadow-soft">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-serif text-lg leading-tight text-foreground">
            Find your match
          </span>
          <span className="block text-xs text-foreground/60">
            Tell us what matters — we'll rank brands by fit for you.
          </span>
        </span>
        {active && (
          <span className="hidden sm:inline rounded-full bg-primary/20 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            Match on
          </span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-foreground/60 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="border-t border-primary/15 px-5 pb-5 pt-4 animate-fade-in">
          <div className="grid gap-3 sm:grid-cols-2">
            {dims.map((d) => {
              const w = state[d.key] ?? 0;
              return (
                <div key={d.key} className="rounded-xl bg-card/70 p-3">
                  <div className="mb-2 flex items-baseline justify-between gap-2">
                    <span className="truncate font-serif text-[15px] text-foreground">
                      {d.label}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-foreground/50">
                      {WEIGHT_LABELS[w]}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {STEPS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setWeight(d.key, s)}
                        aria-label={`${d.label}: ${WEIGHT_LABELS[s]}`}
                        aria-pressed={w === s}
                        className={`h-8 flex-1 rounded-full text-xs transition-all ${
                          w === s
                            ? "bg-primary text-primary-foreground shadow-soft"
                            : "bg-accent/50 text-foreground/60 hover:bg-accent"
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-foreground/60">
            <span className="italic">
              Matched to what you care about — not a ranking of brands.
            </span>
            {active && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-foreground/80 hover:bg-accent"
              >
                <RotateCcw className="h-3 w-3" />
                Reset match
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
