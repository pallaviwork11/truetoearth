import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProduct, getSubcategory } from "../data/footwear";

export const Route = createFileRoute("/footwear/$subcategory/$product")({
  loader: ({ params }) => {
    const sub = getSubcategory(params.subcategory);
    const product = getProduct(params.product);
    if (!sub || !product || product.subcategory !== sub.id) throw notFound();
    return { sub, product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.product.brand} ${loaderData.product.name} — The Better Choice`,
          },
          {
            name: "description",
            content: loaderData.product.whyWeChose,
          },
          {
            property: "og:title",
            content: `${loaderData.product.brand} ${loaderData.product.name}`,
          },
          {
            property: "og:description",
            content: loaderData.product.whyWeChose,
          },
        ]
      : [{ title: "Not found — The Better Choice" }],
  }),
  component: ProductDetail,
});

function ProductDetail() {
  const { sub, product: p } = Route.useLoaderData();

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Materials", value: <ChipList items={p.materials} /> },
    { label: "Certifications", value: <ChipList items={p.certifications} /> },
    {
      label: "Made in",
      value: (
        <ChipList
          items={p.euMade ? [...p.madeIn, "EU"] : p.madeIn}
        />
      ),
    },
    { label: "Fair labor", value: p.fairLabor ? "Yes" : "Not verified" },
    { label: "Recycled content", value: p.recycled ? "Yes" : "No" },
    {
      label: "Longevity",
      value: p.longLasting ? "Built to last" : "Regular wear",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-16">
      <Link
        to="/footwear/$subcategory"
        params={{ subcategory: sub.id }}
        className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {sub.label}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-14">
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={p.image}
            alt={`${p.brand} ${p.name}`}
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
          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="rounded-full border border-border px-3 py-1 font-serif text-base text-foreground/80">
              {p.priceBand}
            </span>
            <span className="font-serif text-lg text-foreground/70">
              {p.priceExact}
            </span>
          </div>

          <p className="mt-6 border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/85">
            "{p.whyWeChose}"
          </p>

          <a
            href={p.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90 sm:w-fit sm:justify-start"
          >
            Visit {p.brand}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <div className="mt-3 text-xs text-muted-foreground">
            Founded {p.founded} · {p.headquarters}
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-12">
        <div className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-foreground">
            The full picture
          </h2>
          <dl className="mt-5 divide-y divide-border/60">
            {facts.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                  {row.label}
                </dt>
                <dd className="text-sm text-foreground/85 sm:text-base">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-secondary/10 p-6 ring-1 ring-inset ring-secondary/20">
            <div className="text-xs uppercase tracking-widest text-secondary">
              The standout
            </div>
            <p className="mt-3 font-serif text-lg leading-relaxed text-foreground/85">
              {p.standout}
            </p>
          </div>
          <div className="rounded-2xl bg-accent/40 p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Worth knowing
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {p.considerations}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChipList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((v) => (
        <span
          key={v}
          className="inline-flex rounded-full bg-accent/70 px-2.5 py-1 text-xs text-accent-foreground"
        >
          {v}
        </span>
      ))}
    </div>
  );
}
