import { createFileRoute, Link } from "@tanstack/react-router";
import { canonical } from "../lib/seo";
import imageAsset from "../assets/clay-brands-refined.webp.asset.json";
const image = imageAsset.url;
import { RawMaterialSimulator } from "../components/RawMaterialSimulator";
import { matchRows, summarize } from "../lib/fashion-data";
import { CreditLine, DataSourceNote } from "../components/DataSourceNote";
import {
  validateAnalyticsSearch, resolveSelection, REPORT_URL, DATASET_URL, linkCls,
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

type Stats = { brands: string; products: string; footprint: string; durability: string; raw: string; fin: string };
const STATS: Record<string, Stats> = {
  "General fashion": { brands: "", products: "", footprint: "453.6", durability: "1.19", raw: "37.3", fin: "26.6" },
  "Sportswear & outdoor": { brands: "36", products: "18,853", footprint: "399.7", durability: "1.32", raw: "33.1", fin: "27.6" },
  "Kids fashion": { brands: "10", products: "9,103", footprint: "485.3", durability: "1.17", raw: "30.7", fin: "28.2" },
  "Denim": { brands: "8", products: "7,203", footprint: "544.7", durability: "1.20", raw: "42.2", fin: "25.5" },
  "Underwear, lingerie & socks": { brands: "21", products: "4,438", footprint: "492.3", durability: "1.06", raw: "43.3", fin: "22.1" },
};

const chart1Link = (
  <a href="#chart-1" className="text-[11px] text-primary underline underline-offset-2">(Chart 1)</a>
);

const chart2Link = (
  <a href="#chart-2" className="text-[11px] text-primary underline underline-offset-2">(Chart 2)</a>
);

function Page() {
  const search = Route.useSearch();
  const sel = resolveSelection(search);
  const base = STATS[sel.segment]!;
  const counts = summarize(matchRows({ segment: sel.segment, size: "All sizes", category: "All product categories" }));
  const st = { ...base, brands: String(counts.brands), products: counts.products.toLocaleString("en-US") };
  const isGeneral = sel.segment === "General fashion";
  const tiles: [string, string, string | null][] = [
    ["Brands", st.brands, null],
    ["Products", st.products, null],
    ["Footprint per 100 g (median)", st.footprint, "Lower means lower impact"],
    ["Durability (median)", st.durability, "Official scale 0.67 to 1.45, higher is more durable"],
  ];
  const placeholders = isGeneral ? [3, 4] : [2, 3, 4];

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-5 py-6 sm:px-6 md:py-8">
      <section className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-widest text-primary">Fashion analytics · Step 2 of 2</div>
          <h1 className="mt-2 font-serif text-2xl leading-tight text-foreground md:text-[32px] md:whitespace-nowrap">
            {sel.segment}: footprint overview
          </h1>
          <p className="mt-1 font-sans text-[15px] text-muted-foreground">
            {st.brands} brands · {sel.size} · Official French data, updated 9 November 2026
          </p>
          <p className="mt-2 text-[13px] text-muted-foreground">
            (Only brands that have declared their products' environmental cost in the{" "}
            <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>official French dataset</a>{" "}
            are included.)
          </p>
          <div className="mt-3 flex w-fit flex-wrap items-center gap-x-4 gap-y-1 rounded-[10px] border border-border bg-card px-3 py-2">
            <span className="text-[13px] text-muted-foreground">
              Viewing: {sel.segment} · {sel.size}
            </span>
            <Link
              to="/analytics"
              search={search}
              className="text-[13px] font-medium text-primary underline-offset-2 hover:underline"
            >
              Change filters →
            </Link>
          </div>
        </div>
        <div className="shadow-soft w-[200px] max-w-full shrink-0 self-start overflow-hidden rounded-2xl bg-muted sm:self-center">
          <img src={image} alt="Handmade clay still life of a small bar chart, a folded garment and a leaf on a warm cream backdrop"
            width={1280} height={1024} className="block h-auto w-full object-contain" />
        </div>
      </section>

      <section>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {tiles.map(([l, v, h]) => (
            <div key={l} className="rounded-xl bg-muted px-4 py-3">
              <div className="text-xs text-muted-foreground">{l}</div>
              <div className="mt-1 text-[22px] font-medium text-foreground">{v}</div>
              {h && <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{h}</div>}
            </div>
          ))}
        </div>
        {sel.size !== "All sizes" && (
          <p className="mt-2 text-xs text-muted-foreground">Cards show the whole segment. Company-size detail is coming soon.</p>
        )}
        {sel.segment === "Denim" && (
          <p className="mt-2 text-xs text-muted-foreground">Note: 2 of the 8 Denim brands account for about 97% of its products.</p>
        )}
      </section>

      <section className="rounded-2xl border border-border/60 bg-card p-4">
        <h2 className="text-[13px] font-medium text-foreground">Key takeaways</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] text-foreground">
          {isGeneral ? (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In General fashion, raw materials (37%) and finishing (27%) make up nearly two-thirds of life-cycle impact. Spinning, weaving &amp; knitting and making together are about 12%. {chart1Link}</li>
              <li>In General fashion, coats &amp; jackets and jeans make up 13% of products but 26% of the total footprint. On average, one coat or jacket carries about 3.5 times the footprint of one T-shirt or polo (2,979 vs 861 environmental cost points). {chart2Link}</li>
              <li>The gap between coats and T-shirts comes from weight: coats &amp; jackets are 17.5% of the total weight of General fashion products, close to their 15.5% share of the total footprint. Gram for gram, a T-shirt carries a little more than a coat (504 vs 402 points per 100 g on average). {chart2Link}</li>
            </>
          ) : (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In {sel.segment}, raw materials are {st.raw}% and finishing {st.fin}% of life-cycle impact. {chart1Link}</li>
            </>
          )}
        </ul>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article id="chart-1" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
          <h3 className="font-serif text-[17px] text-foreground">Life-cycle stages by group</h3>
          <p className="mt-1 text-xs text-muted-foreground">Share of the 9 life-cycle stages · all products, all sizes · hover for details</p>
          <div
            className="mt-3 overflow-hidden rounded-xl"
            style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
          >
            <iframe
              src="https://datastudio.google.com/embed/reporting/864a48bb-13c8-47a5-8a44-4842149ee516/page/p_as8ffu3k9d"
              title="Life-cycle stages by group — Looker Studio chart"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", margin: 0, background: "#fff" }}
              allowFullScreen
              scrolling="no"
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </article>
        {isGeneral && (
          <article id="chart-2" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-foreground">Products vs footprint by product type</h3>
            <p className="mt-1 text-xs text-muted-foreground">Share of products and of total footprint · General fashion, all sizes · hover for details</p>
            <div
              className="mt-3 overflow-hidden rounded-xl"
              style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
            >
              <iframe
                src="https://datastudio.google.com/embed/reporting/03bb50e6-041c-4ef2-a127-c05be566d8e5/page/p_g7bey4ei9d"
                title="Products vs footprint by product type — Looker Studio chart"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", margin: 0, background: "#fff" }}
                allowFullScreen
                scrolling="no"
                sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </article>
        )}
        {placeholders.map((n) => (
          <article key={n} id={`chart-${n}`} className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-muted-foreground">Chart {n}</h3>
            <p className="mt-1 text-xs text-transparent select-none" aria-hidden="true">&nbsp;</p>
            <div
              className="mt-3 overflow-hidden rounded-xl"
              style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)" }}
            >
              <div className="flex items-center justify-center rounded-xl border border-dashed border-border/70" style={{ position: "absolute", inset: 0 }}>
                <span className="text-xs text-muted-foreground">Coming soon</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <RawMaterialSimulator />

      <p className="border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
        <DataSourceNote /> ·{" "}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          View the full report in Looker Studio (view only)
        </a>
      </p>
      <div className="mt-4">
        <CreditLine />
      </div>
    </div>
  );
}
