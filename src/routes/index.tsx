import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Footprints, BarChart3, BookOpen, SlidersHorizontal, Sparkles, Shirt, ShoppingBag, Apple } from "lucide-react";

import heroImage from "../assets/hero-handmade-clay.webp.asset.json";
import brandsImage from "../assets/clay-brands-refined.webp.asset.json";
import { SITE_NAME, SITE_URL, canonical } from "../lib/seo";

const HOME_TITLE = "True to Earth — Sustainable brands, matched to your values";
const HOME_DESC =
  "A calm, editorial guide to genuinely sustainable clothing and skincare brands — set your priorities and see which brands fit, backed by honest facts.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESC },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonical("/") },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
              description: HOME_DESC,
            },
            {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              description:
                "An independent editorial guide to genuinely sustainable everyday brands.",
            },
          ],
        }),
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Categories />
      <ForBrands />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-4 sm:px-6 sm:pt-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:min-h-[calc(100vh-4rem)] md:items-center md:gap-14 md:pb-16 md:pt-8 lg:max-h-[920px] lg:pb-24">
      <div>
        <div className="mb-4 inline-flex rounded-full bg-accent px-3 py-1.5 text-[10px] font-semibold tracking-widest text-accent-foreground">
          Choose better, together.
        </div>
        <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl md:text-7xl">
          Because how it's made matters.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/75 sm:mt-5 sm:text-lg">
          True to the earth, and to you.
        </p>
        <div className="mt-5 flex flex-col items-stretch gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href="#categories"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            I'm a shopper
          </a>
          <a
            href="#for-brands"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border bg-transparent px-6 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent/40 hover:text-foreground"
          >
            I'm a brand
          </a>
        </div>
      </div>
      <div className="relative">
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={heroImage.url}
            alt="Handmade modelling clay still life of a cream and ochre bottle, colour-block tote, blush soap on an ochre dish, lidded jar, sage plant, folded terracotta towel and toothbrush"
            width={1280}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {

  const [aud, setAud] = useState<"shop" | "brand">("shop");
  const shopSteps = [
    { n: "1", t: "Pick a category", d: "Clothing and skincare now. Footwear, bags and food, in time." },
    { n: "2", t: "Tell us what matters", d: "Refillable, fair labour, materials, price. You set the priorities." },
    { n: "3", t: "Meet your matches", d: "See which brands fit you best, backed by honest facts." },
  ];
  const brandSteps = [
    { n: "1", t: "Pick your group", d: "Choose your segment and company size." },
    { n: "2", t: "See where your impact comes from", d: "Official French data, broken down by life-cycle stage." },
    { n: "3", t: "Plan your next step", d: "Simulate a reduction, meet your group's leaders, see the rules that apply to you." },
  ];
  const steps = aud === "shop" ? shopSteps : brandSteps;
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border/50 bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-2xl text-foreground/80 sm:text-3xl">
          How it works
        </h2>
        <div role="tablist" className="mt-5 inline-flex rounded-full border border-border bg-card p-1">
          {([["shop", "For shoppers"], ["brand", "For brands"]] as const).map(([k, l]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={aud === k}
              onClick={() => setAud(k)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-medium transition-colors ${aud === k ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-accent"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-border/60 pt-5">
              <div className="font-serif text-4xl text-primary">{s.n}</div>
              <div className="mt-2 font-serif text-xl text-foreground">{s.t}</div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Categories() {
  const live = [
    { label: "Clothing", to: "/clothing" as const, Icon: Shirt },
    { label: "Skincare", to: "/skincare" as const, Icon: Sparkles },
  ];
  const soon = [
    { label: "Footwear", Icon: Footprints },
    { label: "Bags", Icon: ShoppingBag },
    { label: "Food", Icon: Apple },
  ];
  return (
    <section id="categories" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <div className="mb-3 text-xs uppercase tracking-widest text-primary">For shoppers</div>
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
          Start with a category
        </h2>
        <p className="mt-3 text-foreground/70">
          We're building slowly, on purpose. New categories arrive when we
          find enough options worth recommending.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {live.map(({ label, to, Icon }) => (
          <Link
            key={label}
            to={to}
            className="shadow-soft group flex h-44 flex-col justify-between rounded-2xl bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
          >
            <Icon
              className="h-7 w-7 text-primary transition-transform group-hover:scale-110"
              strokeWidth={1.5}
            />
            <div>
              <div className="font-serif text-2xl text-foreground">{label}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                Browse picks →
              </div>
            </div>
          </Link>
        ))}
        {soon.map(({ label, Icon }) => (
          <div
            key={label}
            className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-muted/50 p-6"
            aria-disabled="true"
          >
            <div className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] uppercase tracking-widest text-accent-foreground">
              Coming soon
            </div>
            <Icon className="h-7 w-7 text-foreground/40" strokeWidth={1.5} />
            <div>
              <div className="font-serif text-2xl text-foreground/50">
                {label}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground/70">
                In the works
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ForBrands() {
  const cards = [
    { label: "Fashion analytics", d: "Where your impact comes from.", to: "/analytics" as const, Icon: BarChart3 },
    { label: "Footprint simulator", d: "Try the cuts real brands reached.", to: "/simulator" as const, Icon: SlidersHorizontal },
    { label: "Sustainability guide", d: "EU and French rules, now and next.", to: "/guide" as const, Icon: BookOpen },
  ];
  return (
    <section id="for-brands" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] md:items-center md:gap-14">
        <div>
          <div className="mb-3 text-xs uppercase tracking-widest text-primary">For brands</div>
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
            Know your footprint. Know your rules.
          </h2>
          <p className="mt-3 text-foreground/70">
            Built on official French government data on clothing's environmental cost.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            Official French government data · No sponsors · Independent analysis
          </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {cards.map(({ label, d, to, Icon }) => (
              <Link
                key={label}
                to={to}
                className="shadow-soft group flex min-w-0 flex-col justify-start gap-4 rounded-2xl bg-card p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <Icon className="h-6 w-6 text-primary transition-transform group-hover:scale-110" strokeWidth={1.5} />
                <div>
                  <div className="font-serif break-words text-[20px] leading-tight text-foreground">{label}</div>
                  <p className="mt-1 text-[14px] text-foreground/70">{d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={brandsImage.url}
            alt="Handmade clay still life of a small bar chart, a folded garment and a leaf on a warm cream backdrop"
            width={1280}
            height={1024}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
