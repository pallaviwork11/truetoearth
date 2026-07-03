import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useIsMobile } from "../hooks/use-mobile";

export interface MultiSelectOption {
  value: string;
  label: string;
  count: number;
  disabled: boolean;
}

interface Props {
  label: string;
  options: MultiSelectOption[];
  selected: string[];
  onChange: (next: string[]) => void;
  quickOption?: { label: string; active: boolean; onToggle: () => void };
}

export function MultiSelect({
  label,
  options,
  selected,
  onChange,
  quickOption,
}: Props) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggle = (v: string) => {
    onChange(
      selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v],
    );
  };

  const count = selected.length + (quickOption?.active ? 1 : 0);

  const trigger = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${
        count > 0
          ? "border-primary/40 bg-primary/10 text-foreground"
          : "border-border bg-card text-foreground/80 hover:bg-accent"
      }`}
      aria-haspopup="listbox"
      aria-expanded={open}
    >
      {label}
      {count > 0 && (
        <span className="ml-0.5 rounded-full bg-primary/20 px-1.5 py-0.5 text-[10px] font-medium">
          {count}
        </span>
      )}
      <ChevronDown className="h-3.5 w-3.5" />
    </button>
  );

  const list = (
    <ul className="max-h-[60vh] overflow-y-auto py-1 sm:max-h-80">
      {quickOption && (
        <li>
          <button
            type="button"
            onClick={quickOption.onToggle}
            className="flex w-full items-center gap-2 border-b border-border/50 px-4 py-3 text-left text-sm hover:bg-accent"
          >
            <span
              className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                quickOption.active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border"
              }`}
            >
              {quickOption.active && <Check className="h-3 w-3" />}
            </span>
            <span className="font-medium text-foreground">
              {quickOption.label}
            </span>
          </button>
        </li>
      )}
      {options.map((o) => {
        const on = selected.includes(o.value);
        return (
          <li key={o.value}>
            <button
              type="button"
              disabled={o.disabled && !on}
              onClick={() => toggle(o.value)}
              className={`flex min-h-[44px] w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition-colors ${
                o.disabled && !on
                  ? "cursor-not-allowed text-foreground/30"
                  : "hover:bg-accent"
              }`}
            >
              <span
                className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                  on
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border"
                }`}
              >
                {on && <Check className="h-3 w-3" />}
              </span>
              <span className="flex-1 truncate">{o.label}</span>
              <span className="text-xs text-muted-foreground">{o.count}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="relative">
      {trigger}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          {isMobile ? (
            <div className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t border-border bg-card shadow-lift">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
                <span className="font-serif text-lg">{label}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-sm text-primary"
                >
                  Done
                </button>
              </div>
              {list}
            </div>
          ) : (
            <div className="shadow-lift absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-card">
              {list}
            </div>
          )}
        </>
      )}
    </div>
  );
}
