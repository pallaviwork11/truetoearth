import { Link } from "@tanstack/react-router";
import { defaultSearch as guideDefaults } from "@/lib/guide";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr]">
          <div>
            <div className="font-serif text-2xl font-semibold text-foreground">
              True to Earth<span className="text-primary">.</span>
            </div>
            <p className="mt-3 max-w-sm font-serif text-lg italic text-foreground/70">
              Choose better, together.
              <br />
              True to the earth, and to you.
            </p>
          </div>
          <div className="text-sm">
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              For brands
            </div>
            <ul className="space-y-2">
              <li>
                <Link to="/for-brands" className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Fashion analytics
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Footprint simulator
                </Link>
              </li>
              <li>
                <Link to="/guide" search={guideDefaults} className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Sustainability guide
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              For shoppers
            </div>
            <ul className="space-y-2">
              <li>
                <Link to="/clothing" className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Clothing
                </Link>
              </li>
              <li>
                <Link to="/skincare" className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                  Skincare
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Get in touch
            </div>
            <Link to="/community" className="mb-2 block hover:text-primary max-sm:flex max-sm:min-h-11 max-sm:items-center max-sm:mb-0">Community</Link>
            <a
              href="mailto:pallaviwork11@gmail.com"
              className="hover:text-primary max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
            >
              Say hello
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-border/50 pt-6 text-xs text-muted-foreground">
          © 2026 True to Earth · Independently curated.
        </div>
      </div>
    </footer>
  );
}
