import { Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const COMING_SOON = ["Skincare", "Clothing", "Bags", "Food"];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="border-b border-border/60 bg-background/85 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          The Better Choice<span className="text-primary">.</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm sm:gap-7">
          <Link
            to="/"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-primary font-medium" }}
          >
            Home
          </Link>
          <div ref={ref} className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-1 text-foreground/80 transition-colors hover:text-primary"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              Categories
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {open && (
              <div
                role="menu"
                className="shadow-soft absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-border/60 bg-card p-2"
              >
                <Link
                  to="/footwear"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
                >
                  Footwear
                </Link>
                <div className="my-1 border-t border-border/60" />
                {COMING_SOON.map((label) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/40"
                  >
                    <span>{label}</span>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      Soon
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link
            to="/about"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeProps={{ className: "text-primary font-medium" }}
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
