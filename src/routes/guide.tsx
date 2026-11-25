import { createFileRoute } from "@tanstack/react-router";
import { canonical } from "../lib/seo";
import { CreditLine } from "../components/DataSourceNote";

const TITLE = "Sustainability guide for brands | True to Earth";
const DESC = "The EU and French sustainability rules that apply to clothing brands, now and next, explained plainly.";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/guide") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/guide") }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <div className="text-xs uppercase tracking-widest text-primary">For brands</div>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
        Sustainability guide
      </h1>
      <p className="mt-3 max-w-2xl font-serif text-lg italic text-foreground/75">
        This page is being built.
      </p>
      <div className="mt-12 border-t border-border/60 pt-3">
        <CreditLine />
      </div>
    </div>
  );
}
