import { createFileRoute } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import { SITE_NAME, canonical } from "../lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — True to Earth" },
      {
        name: "description",
        content:
          "How we choose products at True to Earth: materials, certifications, labor ethics and durability — explained plainly.",
      },
      { property: "og:title", content: "How we choose — True to Earth" },
      {
        property: "og:description",
        content:
          "The selection criteria behind every pick — materials, certifications, labor ethics and durability, explained plainly.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: canonical("/about") },
    ],
    links: [{ rel: "canonical", href: canonical("/about") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `How we choose — ${SITE_NAME}`,
          description:
            "The selection criteria behind every pick — materials, certifications, labor ethics and durability.",
          mainEntityOfPage: canonical("/about"),
          publisher: { "@type": "Organization", name: SITE_NAME, url: canonical("/") },
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-20">
      <div className="text-xs uppercase tracking-widest text-primary">
        About True to Earth
      </div>
      <h1 className="mt-3 font-serif text-4xl leading-[1.1] text-foreground sm:text-5xl">
        We pick things the way a good friend would.
      </h1>
      <p className="mt-6 font-serif text-xl italic leading-relaxed text-foreground/75">
        True to Earth isn't a marketplace. It's a small, opinionated
        notebook of the genuinely better versions of everyday things — the
        ones we'd actually buy again, with our own money, and recommend
        without flinching.
      </p>

      <div className="mt-14 space-y-12 text-foreground/85">
        <Section
          title="Materials"
          body="We start with what the thing is actually made of. Recycled and renewable materials matter, but so does whether the material can be repaired, resoled, refilled, or composted at the end. A better material lasts longer, ages more gracefully, and doesn't outsource its waste to somewhere less visible."
        />
        <Section
          title="Certifications"
          body="We look for the certifications that are hard to fake — B Corp, GOTS, COSMOS Organic, Leather Working Group, Fair Trade, FSC. We don't require every certification to be present, but we're honest when they aren't, and we say so on the card."
        />
        <Section
          title="Labor ethics"
          body="Where a brand hides its supply chain, we don't include it. Where a brand publishes its factories, wages, or worker rights policies — even imperfectly — we take that seriously. We favour smaller workshops, publicly-listed factories, and living-wage commitments over vague 'ethically made' language."
        />
        <Section
          title="Durability"
          body="The most sustainable product is the one you don't have to replace. We prefer designs that can be repaired, resoled, refilled, or handed down. A €200 pair of boots that lasts ten years is quietly better than a €40 pair replaced twice a year — and we say so in the price band."
        />
      </div>

      <div className="mt-16 flex items-center gap-3 rounded-2xl bg-accent p-6 text-accent-foreground">
        <Leaf
          className="h-5 w-5 shrink-0"
          style={{ color: "var(--color-eco)" }}
          aria-hidden
        />
        <p className="font-serif italic">
          No sponsorships, no affiliate deals with brands we haven't tried,
          and no algorithmic ranking. Just a short list, kept honest.
        </p>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="font-serif text-3xl text-foreground">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed">{body}</p>
    </section>
  );
}
