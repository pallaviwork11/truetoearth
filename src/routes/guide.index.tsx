import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { GuideFooter, GuideHeader } from "@/components/GuideShared";
import { Button } from "@/components/ui/button";
import { changeChoice, defaultSearch, isSelected, questions } from "@/lib/guide";
import { canonical } from "@/lib/seo";
const title = "Sustainability guide for fashion businesses | True to Earth";
const description = "Find the EU and French sustainability rules that apply to your fashion business, with official sources.";
export const Route = createFileRoute("/guide/")({
 head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: canonical("/guide") }] }),
 component: Page,
});
function Page() {
  const search = Route.useSearch();
  const [answers, setAnswers] = useState(() => ({
    ...search,
    markets: [...search.markets],
    products: [...search.products],
  }));
  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 md:py-12">
      <GuideHeader step={1} title="Which rules apply to your fashion business?" subtitle="Answer a few questions. We show what you must do now, what you can do voluntarily, and what is coming, with official sources." />
      <section className="mt-8 space-y-7 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-8">
        {questions.filter(q => (q as { showIf?: string }).showIf !== "FR" || answers.markets.includes("FR")).map(q => <div key={q.t}>
          <h2 className="font-sans text-sm font-bold">{q.t}</h2>
          {q.s && <p className="mt-1 text-xs text-muted-foreground">{q.s}</p>}
          <div className="mt-3 flex flex-wrap gap-2">{q.o.map(([value, label]) => <Button key={value} variant="ghost" aria-pressed={isSelected(answers, q, value)} onClick={() => setAnswers(changeChoice(answers, q, value))} className={`h-auto min-h-11 max-w-full whitespace-normal rounded-full px-4 py-2 text-left text-sm ${isSelected(answers, q, value) ? "bg-foreground text-card hover:bg-foreground/90 hover:text-card" : "bg-muted hover:bg-muted/70"}`}>{label}</Button>)}</div>
          {(q as { notes?: string[] }).notes?.map(n => <p key={n} className="mt-2 text-xs text-muted-foreground">{n}</p>)}
        </div>)}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {answers.markets.length && answers.products.length ? <Button asChild className="min-h-12 rounded-full bg-foreground px-6 text-card hover:bg-foreground/90"><Link to="/guide/results" search={answers} onClick={scrollToTop}>View my rules →</Link></Button> : <Button disabled className="min-h-12 rounded-full bg-foreground px-6 text-card">View my rules →</Button>}
          <Button variant="link" onClick={() => setAnswers({ ...defaultSearch, markets: [...defaultSearch.markets], products: [...defaultSearch.products] })}>Reset answers</Button>
        </div>
      </section>
      <GuideFooter />
    </div>
  );
}
