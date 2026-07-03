import { createFileRoute } from "@tanstack/react-router";
import { Leaf } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Better Choice" },
      {
        name: "description",
        content:
          "How we choose products at The Better Choice: materials, certifications, labor ethics and durability — explained plainly.",
      },
      { property: "og:title", content: "About — The Better Choice" },
      {
        property: "og:description",
        content:
          "The selection criteria behind every pick — materials, ethics, durability.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-20">
      <div className="text-xs uppercase tracking-widest text-primary">
        About The Better Choice
      </div>
      <h1 className="mt-3 font-serif text-4xl leading-[1.1] text-foreground sm:text-5xl">
        We pick things the way a good friend would.
      </h1>
      <p className="mt-6 font-serif text-xl italic leading-relaxed text-foreground/75">
        The Better Choice isn't a marketplace. It's a small, opinionated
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
