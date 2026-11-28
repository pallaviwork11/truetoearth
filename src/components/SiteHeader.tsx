import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { defaultSearch as guideDefaults } from "@/lib/guide";

// Live vs coming-soon categories. Footwear currently holds placeholder data
// so we've hidden it — the routes stay in the codebase for later revisit.
const COMING_SOON = ["Footwear", "Bags", "Food"];

export function SiteHeader() {
  const [open, setOpen] = useState<"shop" | "brand" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const onBrands = useRouterState({ select: (st) => st.location.pathname === "/for-brands" });

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
          onClick={() => setMobileOpen(false)}
        >
          True to Earth<span className="text-primary">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm sm:flex">
          <Link
            to="/"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-primary font-medium" }}
          >
            Home
          </Link>
          <div ref={ref} className="flex items-center gap-7">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => (v === "shop" ? null : "shop"))}
                className="flex items-center gap-1 text-foreground/80 transition-colors hover:text-primary"
                aria-haspopup="menu"
                aria-expanded={open === "shop"}
              >
                For shoppers
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {open === "shop" && (
                <div role="menu" className="shadow-soft absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-border/60 bg-card p-2 animate-fade-in">
                  <Link to="/clothing" onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Clothing</Link>
                  <Link to="/skincare" onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Skincare</Link>
                  <div className="my-1 border-t border-border/60" />
                  {COMING_SOON.map((label) => (
                    <div key={label} className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/40">
                      <span>{label}</span>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Soon</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => (v === "brand" ? null : "brand"))}
                className={`flex items-center gap-1 transition-colors hover:text-primary ${onBrands ? "text-primary font-medium" : "text-foreground/80"}`}
                aria-haspopup="menu"
                aria-expanded={open === "brand"}
              >
                For brands
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {open === "brand" && (
                <div role="menu" className="shadow-soft absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-border/60 bg-card p-2 animate-fade-in">
                  <Link to="/for-brands" onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Overview</Link>
                  <div className="my-1 border-t border-border/60" />
                  <Link to="/analytics" onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">1. Fashion analytics</Link>
                  <Link to="/simulator" onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">2. Footprint simulator</Link>
                  <Link to="/guide" search={guideDefaults} onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">3. Sustainability guide</Link>
                </div>
              )}
            </div>
          </div>
          <Link
            to="/community"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeProps={{ className: "text-primary font-medium" }}
          >
            Community
          </Link>
        </nav>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground sm:hidden"
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border/60 bg-background sm:hidden animate-fade-in">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4 text-base">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] py-3 text-foreground/80"
            >
              Home
            </Link>
            <div className="pt-3 text-xs uppercase tracking-widest text-muted-foreground">
              For shoppers
            </div>
            <Link
              to="/clothing"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] py-3 text-foreground/80"
            >
              Clothing
            </Link>
            <Link
              to="/skincare"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] py-3 text-foreground/80"
            >
              Skincare
            </Link>
            <div className="py-3 text-xs uppercase tracking-widest text-muted-foreground">
              Coming soon
            </div>
            {COMING_SOON.map((label) => (
              <div
                key={label}
                className="flex items-center justify-between py-2 text-sm text-foreground/40"
              >
                <span>{label}</span>
                <span className="text-[10px] uppercase tracking-widest">
                  Soon
                </span>
              </div>
            ))}
            <div className={`pt-5 pb-1 text-xs uppercase tracking-widest ${onBrands ? "text-primary font-medium" : "text-muted-foreground"}`}>
              For brands
            </div>
            <Link to="/for-brands" onClick={() => setMobileOpen(false)} className="min-h-[44px] py-3 text-foreground/80" activeProps={{ className: "text-primary font-medium" }}>Overview</Link>
            <div className="border-t border-border/60" />
            <Link to="/analytics" onClick={() => setMobileOpen(false)} className="min-h-[44px] py-3 text-foreground/80">1. Fashion analytics</Link>
            <Link to="/simulator" onClick={() => setMobileOpen(false)} className="min-h-[44px] py-3 text-foreground/80">2. Footprint simulator</Link>
            <Link to="/guide" search={guideDefaults} onClick={() => setMobileOpen(false)} className="min-h-[44px] py-3 text-foreground/80">3. Sustainability guide</Link>
            <Link to="/community" onClick={() => setMobileOpen(false)} className="mt-3 min-h-[44px] border-t border-border/60 py-3 text-foreground/80">Community</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
