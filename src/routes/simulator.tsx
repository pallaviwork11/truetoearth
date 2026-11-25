import { createFileRoute, Link } from "@tanstack/react-router";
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
    <div className="mx-auto max-w-6xl space-y-6 px-6 pb-10 pt-3 md:pb-14">
      <nav aria-label="Breadcrumb" className="!mb-3 font-sans text-[13px] leading-5 text-muted-foreground">
        <Link to="/" hash="for-brands" className="hover:text-foreground hover:underline">For brands</Link> · <h1 className="inline font-sans text-[13px] font-normal">Footprint simulator</h1>
      </nav>
      <div className="!mt-0"><RawMaterialSimulator compact /></div>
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
