import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { canonical } from "../lib/seo";
import image from "../assets/clay-analytics.jpg";

const TITLE = "Fashion analytics | True to Earth";
const DESC = "How fashion segments compare: where clothing's life-cycle impact comes from, built on the official French environmental dataset.";
const REPORT = "https://datastudio.google.com/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce";
const DATASET = "https://www.data.gouv.fr/datasets/affichage-environnemental-des-vetements";
const EMBED = "https://lookerstudio.google.com/embed/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce/page/p_as8ffu3k9d";

export const Route = createFileRoute("/analytics")({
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

const linkCls = "underline decoration-border underline-offset-2 transition-colors hover:text-primary";

function Page() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
      <section className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:gap-12">
        <div>
          <div className="text-xs uppercase tracking-widest text-primary">Fashion analytics</div>
          <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl">
            How fashion segments compare.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
            Choose your filters to view fashion analytics for comparable brands.
          </p>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            (Only brands that have declared their products' environmental cost in the official French dataset are included.)
          </p>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
            Source:{" "}
            <a href={DATASET} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Affichage environnemental des vêtements, Ministère de la Transition écologique, on data.gouv.fr
            </a>
            , updated 9 November 2026 ·{" "}
            <a href={REPORT} target="_blank" rel="noopener noreferrer" className={linkCls}>
              View the full report in Looker Studio (view only)
            </a>
          </p>
        </div>
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={image}
            alt="Handmade clay still life of a stacked bar chart, a folded clay jumper and fabric swatches on a warm cream backdrop"
            width={1402}
            height={1122}
            className="h-auto w-full object-cover md:h-[280px]"
          />
        </div>
      </section>

      <section className="shadow-soft mt-14 rounded-2xl border border-border/60 bg-card p-5 sm:p-8">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Where the impact comes from</h2>
        <p className="mt-4 max-w-3xl font-serif text-xl leading-snug text-foreground sm:text-2xl">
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
            src={EMBED}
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
        <a href={REPORT} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary">
          Explore the full report in Looker Studio (view only)
          <ExternalLink className="h-4 w-4 text-primary" strokeWidth={1.5} />
        </a>
        <p className="text-muted-foreground">
          Data file:{" "}
          <a href={DATASET} target="_blank" rel="noopener noreferrer" className={linkCls}>data.gouv.fr</a>
          , updated 9 November 2026.
        </p>
      </section>
    </div>
  );
}
