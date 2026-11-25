import { createFileRoute } from "@tanstack/react-router";
import { canonical } from "../lib/seo";
import { RawMaterialSimulator } from "../components/RawMaterialSimulator";
import { CreditLine, DataSourceNote, REPORT_URL, linkCls } from "../components/DataSourceNote";

const TITLE = "Footprint simulator | True to Earth";
const DESC = "Cut raw materials and finishing for six clothing types and see which real brands already reach each level.";

export const Route = createFileRoute("/simulator")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/simulator") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/simulator") }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-10 md:py-14">
      <div>
        <div className="text-xs uppercase tracking-widest text-primary">For brands</div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">Footprint simulator</h1>
      </div>
      <RawMaterialSimulator />
      <p className="border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
        <DataSourceNote /> ·{" "}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          View the full report in Looker Studio (view only)
        </a>
      </p>
      <div className="mt-4">
        <CreditLine />
      </div>
    </div>
  );
}
