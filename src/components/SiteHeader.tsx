import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="border-b border-border/60 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="font-serif text-2xl font-semibold tracking-tight text-foreground"
        >
          Ochre<span className="text-primary">.</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            to="/skincare"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeProps={{ className: "text-primary font-medium" }}
          >
            Skincare
          </Link>
          <Link
            to="/shoes"
            className="text-foreground/80 transition-colors hover:text-primary"
            activeProps={{ className: "text-primary font-medium" }}
          >
            Shoes
          </Link>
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
