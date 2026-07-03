import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_1fr_1fr]">
          <div>
            <div className="font-serif text-2xl font-semibold text-foreground">
              Ochre<span className="text-primary">.</span>
            </div>
            <p className="mt-3 max-w-sm font-serif text-lg italic text-foreground/70">
              The genuinely better versions of things you already buy —
              compared honestly, chosen with care.
            </p>
          </div>
          <div className="text-sm">
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Explore
            </div>
            <ul className="space-y-2">
              <li>
                <Link to="/skincare" className="hover:text-primary">
                  Skincare
                </Link>
              </li>
              <li>
                <Link to="/shoes" className="hover:text-primary">
                  Shoes
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Contact
            </div>
            <a
              href="mailto:hello@ochre.co"
              className="hover:text-primary"
            >
              hello@ochre.co
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-border/50 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Ochre. Independently made, no
          sponsored placements.
        </div>
      </div>
    </footer>
  );
}
