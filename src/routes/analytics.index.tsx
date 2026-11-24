import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { canonical } from "../lib/seo";
import {
  FashionAnalyticsHeader, SEGMENTS, SIZES, CATEGORIES, validateAnalyticsSearch, resolveSelection,
} from "../components/FashionAnalyticsHeader";

const TITLE = "Fashion analytics | True to Earth";
const DESC = "Pick your fashion segment, company size and product category to see where clothing's life-cycle impact comes from, using official French data.";

export const Route = createFileRoute("/analytics/")({
  validateSearch: validateAnalyticsSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/analytics") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/analytics") }],
  }),
  component: Page,
});

function Pills({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${
            value === o ? "bg-primary text-primary-foreground shadow-soft" : "bg-accent/40 text-foreground/75 ring-1 ring-inset ring-border/50 hover:bg-accent"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Page() {
  const initial = resolveSelection(Route.useSearch());
  const [segment, setSegment] = useState(initial.segment);
  const [size, setSize] = useState(initial.size);
  const [category, setCategory] = useState(initial.category);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
      <FashionAnalyticsHeader eyebrow="Fashion analytics · Step 1 of 2" title="Fashion analytics" />

      <section className="shadow-soft mt-12 space-y-8 rounded-2xl border border-border/60 bg-card p-5 sm:p-8">
        <div>
          <div className="font-serif text-xl text-foreground">Segment</div>
          <Pills options={SEGMENTS} value={segment} onChange={setSegment} />
        </div>
        <div>
          <div className="font-serif text-xl text-foreground">Company size</div>
          <div className="text-xs text-muted-foreground">Employees</div>
          <Pills options={SIZES} value={size} onChange={setSize} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl text-foreground">Product category</span>
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-accent-foreground">Optional</span>
          </div>
          <Pills options={CATEGORIES} value={category} onChange={setCategory} />
        </div>
        <div className="pt-2">
          <Link
            to="/analytics/results"
            search={{ segment, size, category }}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            View analytics →
          </Link>
        </div>
      </section>
    </div>
  );
}
