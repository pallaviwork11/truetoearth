import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, Footprints, Shirt, ShoppingBag, Apple } from "lucide-react";
import heroImage from "../assets/hero.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Categories />
      <Signup />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-16 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-center md:gap-16 md:pt-24">
      <div>
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs uppercase tracking-widest text-accent-foreground">
          A quiet guide to better things
        </span>
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          The genuinely better versions of things you already buy
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">
          Hand-picked sustainable swaps — compared honestly, and chosen by
          what you care about.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#categories"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Find your swap
          </a>
          <Link
            to="/about"
            className="text-sm text-foreground/70 underline underline-offset-4 hover:text-primary"
          >
            How we choose
          </Link>
        </div>
      </div>
      <div className="relative">
        <div className="shadow-soft overflow-hidden rounded-2xl bg-muted">
          <img
            src={heroImage}
            alt="A warm still life of sustainable everyday objects"
            width={1600}
            height={1200}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "1", t: "Pick a need", d: "A moisturiser. A pair of trainers. Something you were going to buy anyway." },
    { n: "2", t: "Compare the good options", d: "Only the ones that pass — laid out honestly, side by side." },
    { n: "3", t: "Choose by what matters", d: "Materials, ethics, price, longevity. You decide the trade-off." },
  ];
  return (
    <section className="border-y border-border/50 bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-2xl text-foreground/80 sm:text-3xl">
          How it works
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-border/60 pt-5">
              <div className="font-serif text-4xl text-primary">{s.n}</div>
              <div className="mt-2 font-serif text-xl text-foreground">
                {s.t}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {s.d}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Categories() {
  const active = [
    { to: "/skincare" as const, label: "Skincare", Icon: Sparkles },
    { to: "/shoes" as const, label: "Shoes", Icon: Footprints },
  ];
  const soon = [
    { label: "Clothing", Icon: Shirt },
    { label: "Bags", Icon: ShoppingBag },
    { label: "Food", Icon: Apple },
  ];
  return (
    <section id="categories" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
          Start with a category
        </h2>
        <p className="mt-3 text-foreground/70">
          We're building slowly, on purpose. New categories arrive when we
          find enough options worth recommending.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {active.map(({ to, label, Icon }) => (
          <Link
            key={label}
            to={to}
            className="shadow-soft group flex h-44 flex-col justify-between rounded-2xl bg-card p-6 transition-transform hover:-translate-y-1 hover:shadow-lift"
          >
            <Icon
              className="h-7 w-7 text-primary transition-transform group-hover:scale-110"
              strokeWidth={1.5}
            />
            <div>
              <div className="font-serif text-2xl text-foreground">
                {label}
              </div>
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
            <Icon
              className="h-7 w-7 text-foreground/40"
              strokeWidth={1.5}
            />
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

function Signup() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="bg-accent">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
        <div>
          <h2 className="font-serif text-3xl leading-tight text-accent-foreground sm:text-4xl">
            One better swap a week
          </h2>
          <p className="mt-3 max-w-md text-accent-foreground/80">
            No spam, no sponsorships — just one genuinely good find,
            delivered on Sundays.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setDone(true);
          }}
          className="flex w-full flex-col gap-3 sm:flex-row"
        >
          {done ? (
            <div className="w-full rounded-full bg-background px-5 py-3 text-center font-serif italic text-foreground">
              Thank you — see you Sunday.
            </div>
          ) : (
            <>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="min-w-0 flex-1 rounded-full border border-border/60 bg-background px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Subscribe
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
