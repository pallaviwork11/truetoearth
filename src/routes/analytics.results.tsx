import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { canonical } from "../lib/seo";
import image from "../assets/clay-brands.jpg";
import {
  validateAnalyticsSearch, resolveSelection, EMBED_URL, REPORT_URL, DATASET_URL, linkCls,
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
  const search = Route.useSearch();
  const sel = resolveSelection(search);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 md:py-8">
      <section className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-widest text-primary">Fashion analytics · Step 2 of 2</div>
          <h1 className="mt-2 font-serif text-2xl leading-tight text-foreground md:text-[32px] md:whitespace-nowrap">
            How {sel.segment} brands compare.
          </h1>
          <p className="mt-2 text-[13px] text-muted-foreground">
            (Only brands that have declared their products' environmental cost in the{" "}
            <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>official French dataset</a>{" "}
            are included.)
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            <Link to="/analytics" search={search} className="underline underline-offset-4">← Change filters</Link>
          </p>
        </div>
        <div className="shadow-soft w-[260px] max-w-full shrink-0 self-start overflow-hidden rounded-2xl bg-muted sm:self-center">
          <img
            src={image}
            alt="Handmade clay still life of a small bar chart, a folded garment and a leaf on a warm cream backdrop"
            width={1280}
            height={1024}
            className="block h-auto w-full object-contain"
          />
        </div>
      </section>

      <section className="shadow-soft mt-6 rounded-2xl border border-border/60 bg-card p-5">
        <h2 className="font-serif text-xl text-foreground">Where the impact comes from</h2>
        <p className="mt-2 line-clamp-2 max-w-3xl font-serif text-base text-foreground">
          In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. This is where reduction efforts pay off most.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">(All brands, all product categories.)</p>
        <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted md:aspect-auto md:h-[420px]">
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
      </section>

      {/* Future charts: 2-column grid of same-width cards goes here (gap-6). */}

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Source:{" "}
        <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          Affichage environnemental des vêtements, Ministère de la Transition écologique, data.gouv.fr
        </a>
        , updated 9 November 2026 ·{" "}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          View the full report in Looker Studio (view only)
        </a>
      </p>
    </div>
  );
}
