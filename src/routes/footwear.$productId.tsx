import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PRODUCTS, CRITERIA, type Criterion } from "../data/footwear";

export const Route = createFileRoute("/footwear/$productId")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.brand} ${loaderData.product.name} — The Better Choice` },
          { name: "description", content: loaderData.product.whyChosen },
        ]
      : [{ title: "Not found — The Better Choice" }],
  }),
  component: ProductDetail,
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData();

  const rows: [string, string][] = [
    ["Materials", p.materials],
    ["Certification", p.certification],
    ["Made in", p.madeIn],
    ["Labor", p.labor],
    ["Recyclable", p.recyclable],
    ["Longevity", p.longevity],
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-16">
      <Link
        to="/footwear"
        className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Footwear
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-14">
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={p.image}
            alt={`${p.brand} ${p.name}`}
            width={1024}
            height={1024}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {p.brand}
          </div>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            {p.name}
          </h1>
          <div className="mt-4 inline-flex w-fit rounded-full border border-border px-3 py-1 font-serif text-base text-foreground/80">
            {p.priceBand}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.criteria.map((cid: Criterion) => {
              const c = CRITERIA.find((x) => x.id === cid)!;
              return (
                <span
                  key={cid}
                  className="inline-flex items-center gap-1 rounded-full bg-accent/70 px-2.5 py-1 text-xs text-accent-foreground"
                >
                  <span>{c.icon}</span>
                  {c.label}
                </span>
              );
            })}
          </div>

          <p className="mt-6 border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/85">
            “{p.whyChosen}”
          </p>

          <a
            href={p.brandUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Visit brand
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-14 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-foreground">
          The full picture
        </h2>
        <dl className="mt-5 divide-y divide-border/60">
          {rows.map(([k, v]) => (
            <div
              key={k}
              className="grid grid-cols-[minmax(0,140px)_minmax(0,1fr)] gap-4 py-3 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]"
            >
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                {k}
              </dt>
              <dd className="text-sm text-foreground/85 sm:text-base">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
