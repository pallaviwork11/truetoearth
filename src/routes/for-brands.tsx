import { createFileRoute } from "@tanstack/react-router";
import { canonical } from "../lib/seo";
import { ForBrandsSection } from "../components/ForBrandsSection";

const TITLE = "For brands | True to Earth";
const DESC = "Know your footprint. Know your rules. Fashion analytics, a footprint simulator and a sustainability guide built on official French government data.";

export const Route = createFileRoute("/for-brands")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/for-brands") },
    ],
    links: [{ rel: "canonical", href: canonical("/for-brands") }],
  }),
  component: Page,
});

function Page() {
  return <ForBrandsSection className="pt-16 pb-20 sm:pt-20" />;
}
