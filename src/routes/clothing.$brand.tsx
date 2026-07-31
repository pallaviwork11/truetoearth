import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getClothingBrand, getClothingBrandBadges } from "../data/clothing";
import { BrandCardImage } from "../components/BrandCardImage";
import { BrandBadge } from "../components/BrandListing";
import { SITE_NAME, canonical, metaDescription } from "../lib/seo";

export const Route = createFileRoute("/clothing/$brand")({
  loader: ({ params }) => {
    const brand = getClothingBrand(params.brand);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Not found — ${SITE_NAME}` }] };
    const b = loaderData.brand;
    const desc = metaDescription(
      b.summary,
      `A sustainable clothing brand on ${SITE_NAME}.`,
    );
    const url = canonical(`/clothing/${params.brand}`);
    return {
      meta: [
        { title: `${b.name} — ${SITE_NAME}` },
        { name: "description", content: desc },
        { property: "og:title", content: `${b.name} — Sustainable clothing | ${SITE_NAME}` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Brand",
            name: b.name,
            description: desc,
            url,
          }),
        },
      ],
    };
  },
  component: ClothingBrandDetail,
});

function ClothingBrandDetail() {
  const { brand: b } = Route.useLoaderData();
  const badges = getClothingBrandBadges(b);

  // Neutral facts — plain text, never graded, never scored.
  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Materials", value: <ChipList items={b.materials} /> },
    { label: "Certifications", value: <ChipList items={b.certifications} /> },
    { label: "Labor & wages", value: b.laborAndWages },
    { label: "Made in", value: <ChipList items={b.madeIn} /> },
    { label: "Circularity", value: b.circularity },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-16 animate-fade-in">
      <Link
        to="/clothing"
        className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All clothing
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-14">
        <div className="shadow-soft aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
          <BrandCardImage brandName={b.name} image={b.image} />
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Clothing
          </div>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            {b.name}
          </h1>
          <p className="mt-3 text-sm text-foreground/70">
            <span className="text-muted-foreground">Known for </span>
            <span className="text-foreground/85">{b.knownFor}</span>
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="rounded-full border border-border px-3 py-1 font-serif text-base text-foreground/80">
              {b.priceBand}
            </span>
          </div>

          <p className="mt-6 border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/85">
            {b.summary}
          </p>

          {badges.length > 0 && (
            <div className="mt-6">
              <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Earned strengths
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <BrandBadge key={badge.label} badge={badge} size="md" />
                ))}
              </div>
            </div>
          )}

          <a
            href={b.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90 sm:w-fit sm:justify-start"
          >
            Visit {b.name}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-14 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-foreground">The full picture</h2>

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
