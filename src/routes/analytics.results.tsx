import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { canonical } from "../lib/seo";
import {
  FashionAnalyticsHeader, validateAnalyticsSearch, resolveSelection, EMBED_URL, REPORT_URL, DATASET_URL, linkCls,
} from "../components/FashionAnalyticsHeader";

const TITLE = "Fashion analytics results | True to Earth";
const DESC = "How fashion segments compare: the share of life-cycle impact by stage, from the official French clothing environmental dataset.";

export const Route = createFileRoute("/analytics/results")({
  validateSearch: validateAnalyticsSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/analytics/results") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/analytics/results") }],
  }),
  component: Page,
});

function Page() {
  const sel = resolveSelection(Route.useSearch());
  const [loaded, setLoaded] = useState(false);
  const chips = [sel.segment, sel.size, sel.category];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
      <FashionAnalyticsHeader eyebrow="Fashion analytics · Step 2 of 2" title={`How ${sel.segment} brands compare.`} />

      <div className="mt-10">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Showing:</span>
          {chips.map((c) => (
            <Link
              key={c}
              to="/analytics"
              search={sel}
              className="inline-flex min-h-[36px] items-center rounded-full bg-accent px-3.5 text-sm text-accent-foreground transition-colors hover:bg-accent/70"
            >
              {c}
            </Link>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Use the filters inside the chart to match your selection.</p>
      </div>

      <section className="shadow-soft mt-8 rounded-2xl border border-border/60 bg-card p-5 sm:p-8">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Where the impact comes from</h2>
        <p className="mt-4 max-w-3xl font-serif text-xl text-foreground">
          In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. This is where reduction efforts pay off most.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">(All brands, all product categories.)</p>

        <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted md:aspect-auto md:h-[650px]">
          {!loaded && (
            <div className="absolute inset-0 flex animate-pulse items-center justify-center bg-muted text-sm text-muted-foreground">
              Loading chart…
            </div>
          )}
          <iframe
            src={EMBED_URL}
            title="Where the impact comes from — Looker Studio chart"
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => setLoaded(true)}
          />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Interactive chart from our Looker Studio report: hover for details and use the filters at the top of the chart. Share of the 9 life-cycle stages, not the official score.
        </p>
      </section>

      <section className="mt-10 flex flex-col gap-2 text-sm text-foreground/75">
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary">
          Explore the full report in Looker Studio (view only)
          <ExternalLink className="h-4 w-4 text-primary" strokeWidth={1.5} />
        </a>
        <p className="text-muted-foreground">
          Data file:{" "}
          <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>data.gouv.fr</a>
          , updated 9 November 2026.
        </p>
      </section>
    </div>
  );
}
