import type { ReactNode } from "react";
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

const chart3Link = (
  <a href="#chart-3" className="text-[11px] text-primary underline underline-offset-2">(Chart 3)</a>
);

const chart4Link = (
  <a href="#chart-4" className="text-[11px] text-primary underline underline-offset-2">(Chart 4)</a>
);

function Page() {
  const search = Route.useSearch();
  const sel = resolveSelection(search);
  const base = STATS[sel.segment]!;
  const counts = summarize(matchRows({ segment: sel.segment, size: "All sizes", category: "All product categories" }));
  const st = { ...base, brands: String(counts.brands), products: counts.products.toLocaleString("en-US") };
  const isGeneral = sel.segment === "General fashion";
  const isSport = sel.segment === "Sportswear & outdoor";
  const isKids = sel.segment === "Kids fashion";
  const isDenim = sel.segment === "Denim";
  const isUnderwear = sel.segment === "Underwear, lingerie & socks";
  const chart2Src = isSport
    ? "https://datastudio.google.com/embed/reporting/3851b388-c5b4-480e-954f-7931ec13b0ed/page/p_g7bey4ei9d"
    : isKids
      ? "https://datastudio.google.com/embed/reporting/db6d0878-27ef-4937-8aca-6665ed3dab58/page/p_g7bey4ei9d"
      : isDenim
        ? "https://datastudio.google.com/embed/reporting/f91834a9-7484-4814-aad2-f355d1e1cb48/page/p_g7bey4ei9d"
        : isUnderwear
          ? "https://datastudio.google.com/embed/reporting/0af22429-4a7b-42c8-930d-cd62079236ec/page/p_g7bey4ei9d"
          : "https://datastudio.google.com/embed/reporting/03bb50e6-041c-4ef2-a127-c05be566d8e5/page/p_g7bey4ei9d";
  const chart2Segment = isSport ? "Sportswear & outdoor" : isKids ? "Kids fashion" : isDenim ? "Denim" : isUnderwear ? "Underwear, lingerie & socks" : "General fashion";
  const chart3Src = isDenim
    ? "https://datastudio.google.com/embed/reporting/3a02f7e5-81dd-459d-8463-0ebb027b2bc1/page/p_g7bey4ei9d"
    : isUnderwear
    ? "https://datastudio.google.com/embed/reporting/ecf83b6d-96f7-4884-a2c3-90ebc064e815/page/p_g7bey4ei9d"
    : isKids
    ? "https://datastudio.google.com/embed/reporting/42379a47-5744-48bd-a99f-d633a34f2f54/page/p_g7bey4ei9d"
    : isSport
    ? "https://datastudio.google.com/embed/reporting/df04a4db-6f60-4e88-9da5-955894370259/page/p_g7bey4ei9d"
    : "https://datastudio.google.com/embed/reporting/f0a1a593-b67a-4bb4-9e5b-77fe71a0b7d7/page/p_g7bey4ei9d";
  const chart3Title = isDenim
    ? "Jeans with the lowest footprint"
    : isUnderwear
    ? "Boxers & briefs with the lowest footprint"
    : "Brands with the lowest footprint";
  const chart3Subtitle = isDenim
    ? "Top 10 brands across all segments · median footprint per 100 g · brands with at least 20 jeans"
    : isUnderwear
    ? "Top 5 brands across all segments · median footprint per 100 g · brands with at least 20 knitted boxers & briefs"
    : `Top ${isKids ? "5" : isSport ? "10" : "15"} by median footprint per 100 g · brands with at least 20 products · ${chart2Segment}`;
  const chart4Src = isDenim
    ? "https://datastudio.google.com/embed/reporting/966eebb0-b839-4dfa-a61a-a30edb3c60ec/page/p_g7bey4ei9d"
    : isUnderwear
    ? "https://datastudio.google.com/embed/reporting/04d2e624-91aa-47fe-80ef-ad7099a54380/page/p_g7bey4ei9d"
    : isKids
    ? "https://datastudio.google.com/embed/reporting/a599b36f-b618-4268-885a-a3c36d357481/page/p_g7bey4ei9d"
    : isSport
    ? "https://datastudio.google.com/embed/reporting/26d38e10-91f3-4ebd-8d8e-4511de96f752/page/p_g7bey4ei9d"
    : "https://datastudio.google.com/embed/reporting/892207fe-adad-4a97-9085-485a4aabcaaf/page/p_g7bey4ei9d";
  const chart4Title = isDenim ? "What makes up a jean's footprint" : "What makes up the footprint";
  const chart4Subtitle = isDenim
    ? "Share of official impact points by type of impact · jeans only, compared across segments · hover for details"
    : isUnderwear
    ? "Share of official impact points by type of impact · core products of Underwear, lingerie & socks · hover for details"
    : `Share of official impact points by type of impact · ${chart2Segment}, all sizes · hover for details`;
  const tiles: [string, string, string | null][] = [
    ["Brands", st.brands, null],
    ["Products", st.products, null],
    ["Footprint per 100 g (median)", st.footprint, "Lower means lower impact"],
    ["Durability (median)", st.durability, "Official scale 0.67 to 1.45, higher is more durable"],
  ];
  const showChart4 = isGeneral || isSport || isKids || isDenim || isUnderwear;
  const showChart3 = showChart4;
  const showChart2 = showChart3;
  const placeholders = [2, 3, 4].filter((n) => (
    n === 2 ? !showChart2 : n === 3 ? !showChart3 : !showChart4
  ));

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
              className="text-[13px] font-medium text-primary underline-offset-2 hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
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
        {(() => {
          const S = <a href="https://technical-regulation-information-system.ec.europa.eu/pl/notification/26667/text/F/FR" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary underline underline-offset-2">(source)</a>;
          const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-foreground">{children}</strong>;
          const groups: [ReactNode[], ReactNode[]] | null = isGeneral ? [[
            <><B>Most of the footprint is set before a garment is sewn.</B> In this segment, raw materials (37%) and finishing (27%) make up nearly two-thirds of life-cycle impact, while sewing stays at 6% or less for every product type. {chart1Link} {chart2Link}</>,
            <><B>The lowest footprints come from smaller, higher-priced brands.</B> Of the 10 brands with the lowest footprint per 100 g in this segment, eight are small companies (1 to 50 employees) and none is in the entry-level price tier (T-shirts at €22 or less). {chart3Link}</>,
            <><B>Carbon alone misses most of the footprint.</B> In this segment, water toxicity (harm to freshwater life) is the largest single impact for almost every product type, while climate is about one sixth. Swimwear is the exception: microfibres and waste exported outside the EU make up about 30% of its footprint. {chart4Link}</>,
          ], [
            <><B>Durability: seven of these 10 brands reach the maximum score (1.45)</B>, well above the segment median (1.19). In the official method, durability is scored on two brand practices: a narrower product range and an incentive to repair. {S} {chart3Link}</>,
            <><B>Materials: raw materials are the largest life-cycle stage for most product types in this segment.</B> The fibre a product is made from shapes more of its footprint than any other single stage. {chart2Link}</>,
          ]] : isSport ? [[
            <><B>Where the footprint sits depends on the product.</B> In this segment, raw materials make up half of a pair of socks&apos; footprint (51%), while for shirts, swimwear and T-shirts &amp; polos, finishing (dyeing and treatments) weighs more than raw materials. {chart2Link}</>,
            <><B>Low footprints are reached at every company size, but not at entry-level prices.</B> The segment&apos;s 10 lowest-footprint brands per 100 g range from small labels (Lagoped, FUSION, WISE) to large outdoor companies (Rossignol, Odlo, Helly Hansen), and all are mid-range or high-end. {chart3Link}</>,
            <><B>Carbon alone misses most of the footprint.</B> In this segment, water toxicity (harm to freshwater life) is the largest single impact for most product types, reaching nearly half for jeans (47%) and shirts (44%), while climate is about one sixth. {chart4Link}</>,
          ], [
            <><B>Durability: seven of these 10 brands score 1.44 or more</B>, close to the 1.45 maximum (segment median 1.32). In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. {S} {chart3Link}</>,
            <><B>Technical items: look at microfibres and waste exports first.</B> For coats &amp; jackets, swimwear and socks, these two together account for over a quarter of the footprint, roughly double the share for shirts and T-shirts. {chart4Link}</>,
          ]] : isKids ? [[
            <><B>Sewing carries more weight in children&apos;s clothing.</B> In this segment, making accounts for about 8 to 9% of the footprint of kids&apos; shirts and jeans, above any adult product type in General fashion (6% or less). {chart2Link}</>,
            <><B>Large brands can reach a low footprint.</B> Petit Bateau, Tape à l&apos;œil and Okaïdi, all large companies, rank among the five kids&apos; brands with the lowest footprint per 100 g. {chart3Link}</>,
            <><B>Carbon alone misses most of the footprint.</B> In this segment, water toxicity (harm to freshwater life) is the largest single impact for nearly every product type, close to half for jeans (48%), while climate is about one sixth. {chart4Link}</>,
          ], [
            <><B>Durability is the clearest opportunity.</B> None of the five leading kids&apos; brands scores above 1.30, against a maximum of 1.45 (segment median 1.17). In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. {S} {chart3Link}</>,
            <><B>Coats &amp; jackets: look at accessories first.</B> Zips, buttons and other accessories make up about 16% of their footprint, the highest of any kids&apos; product type. {chart2Link}</>,
          ]] : isDenim ? [[
            <><B>A jean&apos;s footprint has the same profile in every segment.</B> Water toxicity (harm to freshwater life) accounts for 42% to 48%, around three times the share of climate (14% to 15%), while microfibres and waste exported outside the EU stay under 10% combined. {chart4Link}</>,
            <><B>Raw materials are the largest stage for every product type in this segment</B>, from about 41% of the footprint for jeans to nearly half for jumpers &amp; knitwear (49%). Jeans also stand out for sewing, at about 8%. {chart2Link}</>,
            <><B>The leading jeans sit in the upper price tiers.</B> Of the 10 brands with the lowest footprint per 100 g for jeans, eight are high-end and two mid-range, with none at entry level. {chart3Link}</>,
          ], [
            <><B>Durability: the two jeans leaders both reach the maximum score (1.45).</B> Across all 54 brands with at least 20 jeans, denim specialists Atelier Tuffery and 1083 have the lowest footprint per 100 g (segment median durability 1.20). In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. {S} {chart3Link}</>,
            <><B>For jeans, the priority sits upstream, in water toxicity</B>, not in microfibres or waste exports. {chart4Link}</>,
          ]] : isUnderwear ? [[
            <><B>Raw materials are the largest stage for every product type in this segment</B> (40% to 48%). For knitted boxers &amp; briefs and woven boxer shorts, washing at home makes up about a quarter of the footprint, more than dyeing and finishing (15 to 17%). {chart2Link}</>,
            <><B>Carbon alone misses most of the footprint.</B> For boxers, briefs and socks, water toxicity (harm to freshwater life) is the largest single impact at around 36%, more than twice the share of climate (13 to 14%). {chart4Link}</>,
            <><B>Socks and swimwear carry a heavier microfibre burden.</B> Microfibres and waste exported outside the EU make up about a fifth of a sock&apos;s footprint (21%), against about 12% for boxers &amp; briefs and about 30% for swimwear. {chart4Link}</>,
          ], [
            <><B>Durability: the segment&apos;s largest gap.</B> Four of the five brands with the lowest footprint per 100 g for knitted boxers &amp; briefs reach the maximum score (1.45), while the segment median is 1.06, the lowest of the five segments. FUSION and Smoon lead across the 37 brands with at least 20 of these products. In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. {S} {chart3Link}</>,
          ]] : null;
          if (!groups) return (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-normal text-foreground">
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In {sel.segment}, raw materials are {st.raw}% and finishing {st.fin}% of life-cycle impact. {chart1Link}</li>
            </ul>
          );
          return (["In short", "What you can act on"] as const).map((h, gi) => (
            <div key={h} className="mt-3">
              <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{h}</h3>
              <ul className="mt-1.5 list-disc space-y-2 pl-5 text-[15px] leading-normal text-foreground">
                {groups[gi].map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          ));
        })()}
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article id="chart-1" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
          <h3 className="font-serif text-[17px] text-foreground">Life-cycle stages by group</h3>
          <p className="mt-1 text-xs text-muted-foreground">Share of the 9 life-cycle stages · all products, all sizes · hover for details</p>
          <div
            className="mt-3 overflow-hidden rounded-xl max-md:!h-auto max-md:!pb-0 max-md:aspect-[17/10]" style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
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
          <a href={"https://datastudio.google.com/embed/reporting/864a48bb-13c8-47a5-8a44-4842149ee516/page/p_as8ffu3k9d"} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center text-[13px] text-primary underline underline-offset-4 md:hidden">Open chart full screen ↗</a>
        </article>
        {showChart2 && (
          <article id="chart-2" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-foreground">Life-cycle stages by product type</h3>
            <p className="mt-1 text-xs text-muted-foreground">Share of the 9 life-cycle stages · {chart2Segment}, all sizes · hover for details</p>
            <div
              className="mt-3 overflow-hidden rounded-xl max-md:!h-auto max-md:!pb-0 max-md:aspect-[17/10]" style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
            >
              <iframe
                src={chart2Src}
                title="Life-cycle stages by product type — Looker Studio chart"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", margin: 0, background: "#fff" }}
                allowFullScreen
                scrolling="no"
                sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
            <a href={chart2Src} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center text-[13px] text-primary underline underline-offset-4 md:hidden">Open chart full screen ↗</a>
            {isSport && (
              <p className="mt-2 text-xs text-muted-foreground">Product types with fewer than 3 brands are not shown. Includes surf and skate brands, which also sell everyday items like jeans.</p>
            )}
            {isKids && (
              <p className="mt-2 text-xs text-muted-foreground">Product types with fewer than 3 brands are not shown.</p>
            )}
            {isDenim && (
              <p className="mt-2 text-xs text-muted-foreground">One brand accounts for about 97% of the products in this segment, so this chart largely reflects that brand. Product types with fewer than 3 brands are not shown.</p>
            )}
            {isUnderwear && (
              <p className="mt-2 text-xs text-muted-foreground">Jeans and coats &amp; jackets not shown (very few products in this segment).</p>
            )}
          </article>
        )}
        {showChart3 && (
          <article id="chart-3" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-foreground">{chart3Title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{chart3Subtitle}</p>
            <div
              className="mt-3 overflow-hidden rounded-xl max-md:!h-auto max-md:!pb-0 max-md:aspect-[17/10]" style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
            >
              <iframe
                src={chart3Src}
                title={`${chart3Title} — Looker Studio chart`}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", margin: 0, background: "#fff" }}
                allowFullScreen
                scrolling="no"
                sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
            <a href={chart3Src} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center text-[13px] text-primary underline underline-offset-4 md:hidden">Open chart full screen ↗</a>
            {isUnderwear ? (
              <p className="mt-2 text-xs text-muted-foreground">Knitted boxers &amp; briefs only, from every brand in the official data, so brands are compared on the same product.</p>
            ) : (
              <>
                {isDenim && (
                  <p className="mt-2 text-xs text-muted-foreground">Jeans only, from every brand in the official data, so brands are compared on the same product.</p>
                )}
                {!isKids && (
                  <p className={isDenim ? "mt-1 text-xs text-muted-foreground" : "mt-2 text-xs text-muted-foreground"}>Price tiers: entry-level up to €22, mid-range €22 to €55, high-end above €55, for a typical adult T-shirt.</p>
                )}
                {!isDenim && (
                  <p className={isKids ? "mt-2 text-xs text-muted-foreground" : "mt-1 text-xs text-muted-foreground"}>Product mix differs between brands, so compare with care.</p>
                )}
              </>
            )}
          </article>
        )}
        {showChart4 && (
          <article id="chart-4" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-foreground">{chart4Title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{chart4Subtitle}</p>
            <div
              className="mt-3 overflow-hidden rounded-xl max-md:!h-auto max-md:!pb-0 max-md:aspect-[17/10]" style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
            >
              <iframe
                src={chart4Src}
                title={`${chart4Title} — Looker Studio chart`}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", margin: 0, background: "#fff" }}
                allowFullScreen
                scrolling="no"
                sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
            <a href={chart4Src} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center text-[13px] text-primary underline underline-offset-4 md:hidden">Open chart full screen ↗</a>
            {isDenim ? (
              <p className="mt-2 text-xs text-muted-foreground">Jeans from every brand in the official data. Impacts converted to official points with the national method, so they can be compared. Underwear, lingerie &amp; socks not shown (jeans from only 3 brands).</p>
            ) : isUnderwear ? (
              <p className="mt-2 text-xs text-muted-foreground">Impacts converted to official points with the national method, so they can be compared. Shows the segment&apos;s core products: boxers &amp; briefs, socks and swimwear.</p>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">Impacts converted to official points with the national method, so they can be compared. {isSport || isKids ? "Product types with fewer than 3 brands and multipacks are not shown." : "Multipacks excluded."}</p>
            )}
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

      <RawMaterialSimulator segmentNote />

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
