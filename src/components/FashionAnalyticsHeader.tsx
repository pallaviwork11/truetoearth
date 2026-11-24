import type { ReactNode } from "react";
import image from "../assets/clay-brands.jpg";

export const REPORT_URL = "https://datastudio.google.com/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce";
export const DATASET_URL = "https://www.data.gouv.fr/datasets/affichage-environnemental-des-vetements";
export const EMBED_URL = "https://lookerstudio.google.com/embed/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce/page/p_as8ffu3k9d";

export const linkCls = "underline decoration-border underline-offset-2 transition-colors hover:text-primary";

export const SEGMENTS = ["General fashion", "Sportswear & outdoor", "Kids fashion", "Denim", "Underwear, lingerie & socks"];
export const SIZES = ["All sizes", "1 to 50", "51 to 500", "501 to 5,000", "5,001+"];
export const CATEGORIES = [
  "All product categories", "T-shirts & polos", "Jumpers & knitwear", "Trousers & shorts", "Skirts & dresses",
  "Shirts", "Coats & jackets", "Jeans", "Boxers & briefs (knitted)", "Socks", "Swimwear", "Multipacks", "Boxer shorts (woven)",
];

export type AnalyticsSearch = { segment?: string; size?: string; category?: string };

export function validateAnalyticsSearch(s: Record<string, unknown>): AnalyticsSearch {
  const pick = (v: unknown, list: string[]) => (typeof v === "string" && list.includes(v) ? v : undefined);
  const out: AnalyticsSearch = {};
  const seg = pick(s["segment"], SEGMENTS);
  const size = pick(s["size"], SIZES);
  const cat = pick(s["category"], CATEGORIES);
  if (seg) out.segment = seg;
  if (size) out.size = size;
  if (cat) out.category = cat;
  return out;
}

export function resolveSelection(s: AnalyticsSearch) {
  return {
    segment: s.segment ?? SEGMENTS[0]!,
    size: s.size ?? SIZES[0]!,
    category: s.category ?? CATEGORIES[0]!,
  };
}

export function FashionAnalyticsHeader({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <section className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-12">
      <div>
        <div className="text-xs uppercase tracking-widest text-primary">{eyebrow}</div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl font-serif text-lg italic text-foreground/75">
          Choose your filters to view fashion analytics for comparable brands.
        </p>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          (Only brands that have declared their products' environmental cost in the official French dataset are included.)
        </p>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
          Source:{" "}
          <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
            Affichage environnemental des vêtements, Ministère de la Transition écologique, on data.gouv.fr
          </a>
          , updated 9 November 2026 ·{" "}
          <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
            View the full report in Looker Studio (view only)
          </a>
        </p>
      </div>
      <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
        <img
          src={image}
          alt="Handmade clay still life of a small bar chart, a folded garment and a leaf on a warm cream backdrop"
          width={1280}
          height={1024}
          className="h-auto w-full object-cover md:h-[280px]"
        />
      </div>
    </section>
  );
}
