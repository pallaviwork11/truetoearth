import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { canonical } from "../lib/seo";
import image from "../assets/clay-brands.jpg";
import { matchRows, summarize, MIN_BRANDS } from "../lib/fashion-data";
import {
  validateAnalyticsSearch, resolveSelection, REPORT_URL, DATASET_URL, linkCls, SEGMENTS,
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

const C_RAW = "#DB9B43", C_FIN = "#C86542", C_OTHER = "#E3D9CE";
const pct = (n: number) => `${n.toFixed(1)}%`;

function Page() {
  const search = Route.useSearch();
  const sel = resolveSelection(search);
  const narrow = { size: sel.size, category: sel.category };
  const exact = summarize(matchRows({ segment: sel.segment, ...narrow }));
  const fallback = exact.brands < MIN_BRANDS;
  const tiles = fallback ? summarize(matchRows({ segment: sel.segment, size: "All sizes", category: "All product categories" })) : exact;
  const scope = [sel.size !== "All sizes" ? sel.size : null, sel.category !== "All product categories" ? sel.category : null].filter(Boolean).join(" · ") || "all products";
  const bars = SEGMENTS.map((seg) => ({ seg, s: summarize(matchRows({ segment: seg, ...narrow })) }));
  const [tip, setTip] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-5 py-6 sm:px-6 md:py-8">
      <section className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-widest text-primary">Fashion analytics · Step 2 of 2</div>
          <h1 className="mt-2 font-serif text-2xl leading-tight text-foreground md:text-[32px] md:whitespace-nowrap">
            How {sel.segment} brands compare.
          </h1>
          <p className="mt-2 text-[13px] text-muted-foreground">
            (Only brands that have declared their products' environmental cost in the{" "}
            <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>official French dataset</a>{" "}
            are included.) ·{" "}
            <Link to="/analytics" search={search} className={linkCls}>← Change filters</Link>
          </p>
        </div>
        <div className="shadow-soft w-[200px] max-w-full shrink-0 self-start overflow-hidden rounded-2xl bg-muted sm:self-center">
          <img src={image} alt="Handmade clay still life of a small bar chart, a folded garment and a leaf on a warm cream backdrop"
            width={1280} height={1024} className="block h-auto w-full object-contain" />
        </div>
      </section>

      <section>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Products", tiles.products.toLocaleString("en-US")],
            ["Brands", String(tiles.brands)],
            ["Raw materials share", pct(tiles.rawShare)],
            ["Raw materials + finishing", pct(tiles.rawShare + tiles.finShare)],
          ].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-muted px-4 py-3">
              <div className="text-xs text-muted-foreground">{l}</div>
              <div className="mt-1 text-[22px] font-medium text-foreground">{v}</div>
            </div>
          ))}
        </div>
        {fallback && <p className="mt-2 text-xs text-muted-foreground">Not enough brands for this view, showing the whole segment.</p>}
      </section>

      <section className="rounded-2xl border border-border/60 bg-card p-4">
        <h2 className="text-[13px] font-medium text-foreground">Key takeaways</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] text-foreground">
          <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact.</li>
        </ul>
      </section>

      {/* Chart grid: room for 7 more same-size cards. */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-border/60 bg-card p-4">
          <h3 className="font-serif text-[17px] text-foreground">Raw materials and finishing lead everywhere</h3>
          <p className="mt-1 text-xs text-muted-foreground">Share of the 9 life-cycle stages · {scope}</p>
          <div className="mt-4 space-y-3">
            {bars.map(({ seg, s }) => {
              const active = seg === sel.segment;
              const empty = s.brands < MIN_BRANDS;
              const parts = [["Raw materials", s.rawShare, C_RAW], ["Finishing", s.finShare, C_FIN], ["Other 7 stages", s.otherShare, C_OTHER]] as const;
              return (
                <div key={seg} className="grid grid-cols-[minmax(0,9.5rem)_1fr] items-center gap-3">
                  <span className={`truncate text-xs text-foreground ${active ? "font-medium" : "opacity-60"}`}>{seg}</span>
                  {empty ? (
                    <span className="text-xs text-muted-foreground">Not enough brands</span>
                  ) : (
                    <div className="relative flex h-3 overflow-visible rounded bg-muted" style={{ opacity: active ? 1 : 0.45 }}>
                      {parts.map(([name, v, c], i) => {
                        const key = `${seg}|${name}`;
                        return (
                          <button key={name} type="button" aria-label={`${seg}, ${name}: ${pct(v)}`}
                            onMouseEnter={() => setTip(key)} onMouseLeave={() => setTip(null)}
                            onClick={() => setTip(tip === key ? null : key)}
                            className={`relative h-full ${i === 0 ? "rounded-l" : ""} ${i === 2 ? "rounded-r" : ""}`}
                            style={{ width: `${v}%`, background: c }}>
                            {tip === key && (
                              <span className="absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 text-[11px] text-foreground shadow-soft">
                                {seg} · {name} · {pct(v)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-foreground">
            {[["Raw materials", C_RAW], ["Finishing", C_FIN], ["Other 7 stages", C_OTHER]].map(([l, c]) => (
              <span key={l} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />{l}</span>
            ))}
          </div>
        </article>
        <article className="overflow-hidden rounded-2xl border border-border/60 bg-card p-4">
          <h3 className="font-serif text-[17px] text-foreground">All 9 stages, in detail</h3>
          <p className="mt-1 text-xs text-muted-foreground">Interactive Looker Studio chart · all products, all sizes · hover for details</p>
          <div className="mt-4 overflow-hidden rounded-xl">
            <iframe
              src="https://datastudio.google.com/embed/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce/page/p_as8ffu3k9d"
              title="All 9 stages, in detail — Looker Studio chart"
              style={{ border: 0, width: "100%", aspectRatio: "600/400", display: "block" }}
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </article>
      </section>

      <p className="border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
        Source:{" "}
        <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          Affichage environnemental des vêtements, Ministère de la Transition écologique, data.gouv.fr
        </a>
        , updated 9 November 2026 · Unit: share of the 9 life-cycle stages ·{" "}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          View the full report in Looker Studio (view only)
        </a>
      </p>
    </div>
  );
}
