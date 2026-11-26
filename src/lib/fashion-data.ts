import data from "../data/analytics.json";

type Row = (string | number)[];
const cols: string[] = data.columns;
const rows = data.rows as Row[];
const ix = (c: string) => cols.indexOf(c);
const STAGES = ["raw_materials","spinning","weaving_knitting","finishing","making","accessories","transport","use","end_of_life"].map((s) => ix(`sum_lc_${s}`));
const RAW = ix("sum_lc_raw_materials");
const FIN = ix("sum_lc_finishing");
const BRAND = ix("brand_name"), GROUP = ix("brand_group"), CAT = ix("category"), SIZE = ix("size_band"), N = ix("n_products");

export const SIZE_MAP: Record<string, string> = {
  "1-10": "1 to 50", "11-50": "1 to 50", "51-200": "51 to 500", "201-500": "51 to 500",
  "501-1,000": "501 to 5,000", "1,001-5,000": "501 to 5,000", "5,001-10,000": "5,001+", "10,001+": "5,001+",
};
export const CATEGORY_MAP: Record<string, string> = {
  "T-shirt / Polo": "T-shirts & polos", "Pull": "Jumpers & knitwear", "Pantalon / Short": "Trousers & shorts",
  "Jean": "Jeans", "Chemise": "Shirts", "Jupe / Robe": "Skirts & dresses", "Manteau / Veste": "Coats & jackets",
  "Boxer / Slip (tricoté)": "Boxers & briefs (knitted)", "Caleçon (tissé)": "Boxer shorts (woven)",
  "Chaussettes": "Socks", "Maillot de bain": "Swimwear", "Lot de produits": "Multipacks",
};

export type Filter = { segment?: string; size: string; category: string };

export function matchRows(f: Filter): Row[] {
  return rows.filter((r) =>
    (!f.segment || r[GROUP] === f.segment) &&
    (f.size === "All sizes" || SIZE_MAP[r[SIZE] as string] === f.size) &&
    (f.category === "All product categories" || CATEGORY_MAP[r[CAT] as string] === f.category));
}

export function summarize(rs: Row[]) {
  let total = 0, raw = 0, fin = 0, products = 0;
  const brands = new Set<string>();
  for (const r of rs) {
    brands.add(r[BRAND] as string);
    products += r[N] as number;
    for (const i of STAGES) total += r[i] as number;
    raw += r[RAW] as number;
    fin += r[FIN] as number;
  }
  const rawShare = total ? (raw / total) * 100 : 0;
  const finShare = total ? (fin / total) * 100 : 0;
  return { products, brands: brands.size, rawShare, finShare, otherShare: total ? 100 - rawShare - finShare : 0 };
}

export const MIN_BRANDS = 5;
export const ALL = { products: rows.reduce((a, r) => a + (r[N] as number), 0), brands: new Set(rows.map((r) => r[BRAND])).size };
