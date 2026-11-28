import { Link } from "@tanstack/react-router";
import { BarChart3, BookOpen, SlidersHorizontal } from "lucide-react";
import brandsImage from "../assets/clay-brands-refined.webp.asset.json";

export function ForBrandsSection({ className = "py-20" }: { className?: string }) {
  const cards = [
    { label: "Fashion analytics", d: "Where your impact comes from.", to: "/analytics" as const, Icon: BarChart3 },
    { label: "Footprint simulator", d: "Try the cuts real brands reached.", to: "/simulator" as const, Icon: SlidersHorizontal },
    { label: "Sustainability guide", d: "EU and French rules, now and next.", to: "/guide" as const, Icon: BookOpen },
  ];
  return (
    <section id="for-brands" className={`scroll-mt-20 mx-auto max-w-6xl px-6 ${className}`}>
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
