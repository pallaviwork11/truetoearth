import { ArrowUpRight, Leaf } from "lucide-react";

export type TagTone = "materials" | "value" | "labor" | "allrounder";

export interface ProductTag {
  label: string;
  tone: TagTone;
}

export interface ProductCardProps {
  image: string;
  brand: string;
  name: string;
  priceBand: "€" | "€€" | "€€€";
  tags: ProductTag[];
  facts: {
    materials: string;
    certification: string;
    madeIn: string;
  };
  whyPicked: string;
  shopUrl: string;
}

const toneClasses: Record<TagTone, string> = {
  materials:
    "bg-[color:var(--color-primary)]/12 text-[color:var(--color-primary)] ring-[color:var(--color-primary)]/25",
  value:
    "bg-[color:var(--color-secondary)]/12 text-[color:var(--color-secondary)] ring-[color:var(--color-secondary)]/25",
  labor:
    "bg-accent text-accent-foreground ring-[color:var(--color-secondary)]/20",
  allrounder:
    "bg-[color:var(--color-primary)]/18 text-foreground ring-[color:var(--color-primary)]/30",
};

export function ProductCard(props: ProductCardProps) {
  const { image, brand, name, priceBand, tags, facts, whyPicked, shopUrl } =
    props;

  return (
    <article className="shadow-soft group rounded-2xl bg-card p-5 transition-shadow hover:shadow-lift sm:p-6">
      <div className="grid gap-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:gap-7">
        <div className="overflow-hidden rounded-xl bg-muted">
          <img
            src={image}
            alt={`${brand} ${name}`}
            loading="lazy"
            width={640}
            height={640}
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {brand}
              </div>
              <h3 className="mt-1 font-serif text-2xl leading-tight text-foreground">
                {name}
              </h3>
            </div>
            <div
              className="shrink-0 rounded-full border border-border px-3 py-1 font-serif text-base text-foreground/80"
              aria-label={`Price ${priceBand}`}
            >
              {priceBand}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t.label}
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${toneClasses[t.tone]}`}
              >
                {t.label}
              </span>
            ))}
          </div>

          <dl className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/75">
            <div className="flex items-center gap-1.5">
              <dt className="text-muted-foreground">Materials</dt>
              <dd>· {facts.materials}</dd>
            </div>
            <span className="hidden text-muted-foreground sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <Leaf
                className="h-3.5 w-3.5"
                style={{ color: "var(--color-eco)" }}
                aria-hidden
              />
              <dt className="text-muted-foreground">Cert.</dt>
              <dd>· {facts.certification}</dd>
            </div>
            <span className="hidden text-muted-foreground sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <dt className="text-muted-foreground">Made in</dt>
              <dd>· {facts.madeIn}</dd>
            </div>
          </dl>

          <p className="mt-5 border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/85">
            “{whyPicked}”
          </p>

          <div className="mt-6">
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Shop
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
