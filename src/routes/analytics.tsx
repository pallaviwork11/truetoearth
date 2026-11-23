import { createFileRoute } from "@tanstack/react-router";
import { canonical } from "../lib/seo";

const TITLE = "Analytics for brands | True to Earth";
const DESC = "Where your clothing brand's environmental impact comes from, and how to reduce it, built on official French data.";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/analytics") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/analytics") }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <div className="text-xs uppercase tracking-widest text-primary">For brands</div>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
        Analytics
      </h1>
      <p className="mt-3 max-w-2xl font-serif text-lg italic text-foreground/75">
        This page is being built.
      </p>
    </div>
  );
}
