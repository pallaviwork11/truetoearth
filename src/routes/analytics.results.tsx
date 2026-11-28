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
              <li>In this segment, raw materials (37%) and finishing (27%) make up nearly two-thirds of life-cycle impact. Spinning, weaving &amp; knitting and making together are about 12%. {chart1Link}</li>
              <li>In this segment, finishing (dyeing and treatments) weighs more than raw materials for some product types: knitted boxers &amp; briefs (33% vs 25%), woven boxer shorts (26% vs 24%) and multipacks (38% vs 33%). {chart2Link}</li>
              <li>In this segment, for T-shirts &amp; polos and boxers &amp; briefs, washing and care at home (the use stage) is about a fifth of the footprint (22 to 23%), twice the share for jeans or trousers and 8 times that of coats &amp; jackets (2.6%). Sewing stays at 6% or less for every product type. {chart2Link}</li>
              <li>The 10 brands with the lowest footprint per 100 g in this segment all sit well below the segment median (454). Eight of the ten are small companies (1 to 50 employees), and none is in the entry-level price tier (T-shirts at €22 or less). {chart3Link}</li>
              <li>Of the 10 brands with the lowest footprint per 100 g in this segment, seven have the maximum durability score (1.45), well above the segment median (1.19). In the official method, durability is scored on two brand practices: a smaller product range and an incentive to repair. <a href="https://technical-regulation-information-system.ec.europa.eu/pl/notification/26667/text/F/FR" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary underline underline-offset-2">(source)</a> {chart3Link}</li>
              <li>In this segment, water toxicity (harm to freshwater life) is the largest single part of the footprint for almost every product type, ahead of climate. It weighs most for jeans (about 42%) and shirts (38%). {chart4Link}</li>
              <li>Climate is a steady share everywhere, about one sixth of the footprint (14 to 18%), so looking at carbon alone leaves out most of a product&apos;s footprint. {chart4Link}</li>
              <li>Swimwear is the exception: microfibres and waste exported outside the EU make up about 30% of its footprint, more than for any other product type, and microfibres alone outweigh water toxicity. {chart4Link}</li>
            </>
          ) : isSport ? (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In this segment, raw materials make up half of a pair of socks&apos; footprint (51%), more than for any other product type. {chart2Link}</li>
              <li>Coats &amp; jackets stand out for accessories such as zips and buttons (about 12% of their footprint, the highest of any product type), while washing at home barely counts for them (3%). {chart2Link}</li>
              <li>For shirts, swimwear and T-shirts &amp; polos, finishing (dyeing and treatments) weighs more than raw materials. {chart2Link}</li>
              <li>Company size is no barrier to a low footprint: the segment&apos;s 10 lowest-footprint brands per 100 g range from small labels (Lagoped, FUSION, WISE) to large outdoor companies (Rossignol, Odlo, Helly Hansen). {chart3Link}</li>
              <li>The lowest footprints sit in the upper price tiers: all 10 leading brands are positioned mid-range or high-end (T-shirts from €22 to €55, or above €55), with none at entry level. {chart3Link}</li>
              <li>The leaders also score near the top on durability: seven of the 10 reach 1.44 or more, close to the 1.45 maximum. In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. <a href="https://technical-regulation-information-system.ec.europa.eu/pl/notification/26667/text/F/FR" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary underline underline-offset-2">(source)</a> {chart3Link}</li>
              <li>In this segment, water toxicity (harm to freshwater life) is the largest single impact for most product types, reaching nearly half of the footprint for jeans (47%) and shirts (44%). {chart4Link}</li>
              <li>Technical and outdoor items carry a distinct burden: for coats &amp; jackets, swimwear and socks, microfibres and waste exported outside the EU together account for over a quarter of the footprint, roughly double the share for shirts and T-shirts. {chart4Link}</li>
              <li>Climate remains a stable share across all product types, about one sixth of the footprint (14 to 18%): carbon alone captures only a fraction of the picture. {chart4Link}</li>
            </>
          ) : isKids ? (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In this segment, the Use stage (washing and care at home) weighs most on everyday basics: about a quarter of the footprint for T-shirts &amp; polos and knitted boxers &amp; briefs, against barely 2% for coats &amp; jackets. {chart2Link}</li>
              <li>Sewing carries more weight in children&apos;s clothing: making accounts for about 8 to 9% of the footprint of kids&apos; shirts and jeans, above any adult product type in General fashion (6% or less). {chart2Link}</li>
              <li>Coats &amp; jackets stand out for accessories such as zips and buttons, about 16% of their footprint, the highest of any kids&apos; product type. {chart2Link}</li>
              <li>In this segment, a low footprint is achievable at scale: Petit Bateau, Tape à l&apos;œil and Okaïdi, all large companies offering 10 or more product types, rank among the five kids&apos; brands with the lowest footprint per 100 g. {chart3Link}</li>
              <li>Durability remains the clearest opportunity: none of these five leaders scores above 1.30 on durability, against a maximum of 1.45. In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. <a href="https://technical-regulation-information-system.ec.europa.eu/pl/notification/26667/text/F/FR" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary underline underline-offset-2">(source)</a> {chart3Link}</li>
              <li>In this segment, water toxicity (harm to freshwater life) is the largest single impact for nearly every product type, reaching close to half of the footprint for jeans (48%). {chart4Link}</li>
              <li>Coats &amp; jackets carry a distinct burden: microfibres and waste exported outside the EU together account for about a fifth of their footprint, more than double the share for shirts. {chart4Link}</li>
              <li>Climate remains a stable share across all kids&apos; product types, about one sixth of the footprint (15 to 18%): carbon alone captures only a fraction of the picture. {chart4Link}</li>
            </>
          ) : isDenim ? (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In this segment, raw materials are the largest life-cycle stage for every product type, from about 41% of the footprint for jeans to nearly half for jumpers &amp; knitwear (49%). {chart2Link}</li>
              <li>Jeans stand out for sewing: making accounts for about 8% of their footprint, against 2% or less for the other product types. {chart2Link}</li>
              <li>Across all 54 brands with at least 20 jeans, denim specialists Atelier Tuffery and 1083 have the lowest footprint per 100 g, both at the maximum durability score (1.45). {chart3Link}</li>
              <li>A low-footprint jean is achievable at scale: ARMEDANGELS ranks in the top 10 with more than 350 jeans declared. {chart3Link}</li>
              <li>The leading jeans sit in the upper price tiers: eight of the ten brands are high-end and two mid-range (T-shirts from €22 to €55, or above €55), with none at entry level. {chart3Link}</li>
              <li>Whatever the segment, a jean&apos;s footprint has the same profile: water toxicity (harm to freshwater life) accounts for 42% to 48%, around three times the share of climate (14% to 15%). {chart4Link}</li>
              <li>For jeans, microfibres and waste exported outside the EU remain minor, under 10% of the footprint combined in every segment. The priority sits upstream, in water toxicity. {chart4Link}</li>
            </>
          ) : isUnderwear ? (
            <>
              <li>In every segment, raw materials and finishing account for roughly 59% to 68% of life-cycle impact. {chart1Link}</li>
              <li>In this segment, raw materials are the largest life-cycle stage for every product type, accounting for 40% to 48% of the footprint. {chart2Link}</li>
              <li>For underwear itself, knitted boxers &amp; briefs and woven boxer shorts, the Use stage (washing and care at home) makes up about a quarter of the footprint, more than dyeing and finishing (15 to 17%). {chart2Link}</li>
              <li>Across all 37 brands with at least 20 knitted boxers &amp; briefs, FUSION and Smoon have the lowest footprint per 100 g, both at the maximum durability score (1.45). {chart3Link}</li>
              <li>A low-footprint brief is achievable at scale: Le Slip Français ranks in the top five with nearly 300 boxers &amp; briefs declared. {chart3Link}</li>
              <li>Four of the five leading brands reach the maximum durability score (1.45). In the official method, durability reflects two brand practices: a narrower product range and an incentive to repair. <a href="https://technical-regulation-information-system.ec.europa.eu/pl/notification/26667/text/F/FR" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary underline underline-offset-2">(source)</a> {chart3Link}</li>
              <li>In this segment, water toxicity (harm to freshwater life) is the largest single impact for boxers, briefs and socks, at around 36% of the footprint, more than twice the share of climate (13 to 14%). {chart4Link}</li>
              <li>Socks carry nearly double the microfibre and waste-export burden of boxers &amp; briefs: together these account for about a fifth of a sock&apos;s footprint (21%), against about 12% for boxers &amp; briefs. {chart4Link}</li>
              <li>Swimwear stands apart: microfibres and waste exported outside the EU make up about 30% of its footprint, and microfibres alone almost match water toxicity. {chart4Link}</li>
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
        {showChart2 && (
          <article id="chart-2" className="scroll-mt-24 rounded-2xl border border-border/60 bg-card px-3 py-4">
            <h3 className="font-serif text-[17px] text-foreground">Life-cycle stages by product type</h3>
            <p className="mt-1 text-xs text-muted-foreground">Share of the 9 life-cycle stages · {chart2Segment}, all sizes · hover for details</p>
            <div
              className="mt-3 overflow-hidden rounded-xl"
              style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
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
              className="mt-3 overflow-hidden rounded-xl"
              style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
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
              className="mt-3 overflow-hidden rounded-xl"
              style={{ position: "relative", width: "100%", height: 0, paddingBottom: "calc(50% + 48px)", background: "#fff" }}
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
