import { createFileRoute, Link } from "@tanstack/react-router";
import { Footprints } from "lucide-react";
import { SUBCATEGORIES } from "../data/footwear";
import { canonical } from "../lib/seo";

export const Route = createFileRoute("/footwear/")({
  head: () => ({
    meta: [
      { title: "Footwear — True to Earth" },
      {
        name: "description",
        content:
          "Genuinely sustainable footwear — choose a category to browse our curated picks, with materials, certifications and origin laid out plainly.",
      },
      { property: "og:title", content: "Sustainable footwear — True to Earth" },
      {
        property: "og:description",
        content:
          "Sustainable sneakers, runners and slip-ons — chosen with care, with the honest facts behind every pick.",
      },
      { property: "og:url", content: canonical("/footwear") },
    ],
    links: [{ rel: "canonical", href: canonical("/footwear") }],
  }),
  component: FootwearLanding,
});

function FootwearLanding() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
          <Footprints className="h-4 w-4" strokeWidth={1.5} />
          Footwear
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          Shoes worth wearing out.
        </h1>
        <p className="mt-5 font-serif text-lg italic text-foreground/75">
          Pick a category to see our curated picks — filter by what matters
          most to you.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {SUBCATEGORIES.map((s) => (
          <Link
            key={s.id}
            to="/footwear/$subcategory"
            params={{ subcategory: s.id }}
            className="shadow-soft group flex flex-col overflow-hidden rounded-2xl bg-card transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={s.image}
                alt={`Browse ${s.label} footwear`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="font-serif text-2xl text-foreground">
                {s.label}
              </div>
              <p className="mt-2 flex-1 font-serif text-base italic text-foreground/70">
                {s.blurb}
              </p>
              <div className="mt-4 text-xs uppercase tracking-widest text-primary">
                Browse picks →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
