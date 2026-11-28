import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GROUPS, EMPLOYEE_BANDS, TURNOVER_BANDS, evaluate, type ResolvedLaw } from "@/data/guide-rules";
import { choiceLabel, dateYears, toAnswers } from "@/lib/guide";
import { evaluateSubmissions } from "@/data/submissions";
import { GuideFooter, GuideHeader } from "@/components/GuideShared";
import { GuideLawCard, groupStyles } from "@/components/GuideLawCard";
import { Button } from "@/components/ui/button";
import { canonical } from "@/lib/seo";

const title = "Your fashion sustainability rules | True to Earth";
const description = "Your applicable sustainability laws, what you must submit and voluntary actions, based on your business answers.";
export const Route = createFileRoute("/guide/results")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: canonical("/guide/results") }] }),
  component: Results,
});

function Timeline({ laws }: { laws: ResolvedLaw[] }) {
  return <div className="mb-6">
    <div className="relative grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div className="absolute inset-x-8 top-6 hidden border-t-2 border-dotted border-border lg:block" aria-hidden="true" />
      {[2027, 2028, 2029, 2030].map(year => <div key={year} className="relative min-w-0">
        <div className="relative mb-3 flex h-14 items-center justify-center"><img src="/guide/stone.png" alt="" aria-hidden="true" className="absolute h-14 w-[120px] max-w-full object-fill" /><span className="relative font-serif text-xl">{year}</span></div>
        <div className="space-y-2">{laws.filter(l => l.status === "now" || l.status === "coming" || l.status === "expected").flatMap(l => l.dates.filter(([, value]) => dateYears(value).includes(year)).map(([label, value], i) => <p key={`${l.id}-${i}`} className={`rounded-lg border bg-card p-3 text-xs leading-relaxed ${l.status === "expected" ? "border-dashed border-guide-expected text-muted-foreground" : "border-border"}`}>{l.name} / {label}: {value}</p>))}</div>
      </div>)}
    </div>
    <p className="mt-3 text-xs text-muted-foreground">Solid boxes are set in law. Dashed boxes are plans or estimates.</p>
  </div>;
}

function Results() {
  const search = Route.useSearch(), answers = toAnswers(search);
  const laws = evaluate(answers), applicable = laws.filter(l => l.applies), excluded = laws.filter(l => !l.applies);
  const [open, setOpen] = useState(false);
  const submissions = evaluateSubmissions(answers);
  const groups = GROUPS as [ResolvedLaw["status"], string, string, string, string][];
  return <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 md:py-12">
    <GuideHeader step={2} title="Your rules at a glance" />
    <p className="mt-1.5 mb-2 text-[12px] text-muted-foreground">We keep checking these rules to keep them accurate and up to date. Spotted a mistake? <Link to="/community" className="text-primary underline underline-offset-2">Tell us in the Community</Link>.</p>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-border bg-card px-3 py-2 text-[13px]">
      <p className="min-w-0 text-muted-foreground">Viewing: {choiceLabel("role", answers.role)} · based in {choiceLabel("base", answers.base)} · sells in {[...answers.markets].map(v => choiceLabel("markets", v)).join(", ")} · {[...answers.products].map(v => choiceLabel("products", v)).join(", ")} · {EMPLOYEE_BANDS[answers.emp]} employees · turnover {TURNOVER_BANDS[answers.turn]}</p>
      <Button asChild variant="link" className="h-auto shrink-0 p-0 text-[13px] max-sm:min-h-11"><Link to="/guide" search={search} onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}>Change answers →</Link></Button>
    </div>

    <section className="mt-8 grid auto-rows-fr grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Rules by status">
      {groups.map(([status, name]) => <Button key={status} variant="ghost" onClick={() => document.getElementById(`rules-${status}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })} className="h-full min-w-0 flex-col gap-2 whitespace-normal rounded-2xl border border-border bg-card p-4 shadow-soft transition-transform hover:-translate-y-1 hover:bg-card hover:shadow-lift">
        <img src={`/guide/pot-${status}.png`} alt="" aria-hidden="true" className="h-22 w-22 shrink-0 object-contain" />
        <span className="font-serif text-3xl">{applicable.filter(l => l.status === status).length}</span>
        <span className="min-h-10 text-center text-sm">{name}</span>
      </Button>)}
    </section>

    {submissions.length > 0 && <section className="mt-9"><h2 className="font-serif text-[22px]">What you must submit</h2><p className="mt-1 text-[13px] text-muted-foreground">Filings, registrations and reports you have to make yourself, plus voluntary ones (marked Voluntary). Rule start dates are on each card below.</p><div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">{submissions.map(s => <article key={s.id} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3.5 text-[13.5px] leading-relaxed">
      <div className="flex flex-wrap gap-1.5"><span className={`rounded-full ${s.freq === "Voluntary" ? "bg-[#869176]" : "bg-[#DB9B43]"} px-2 py-0.5 text-[10.5px] font-bold uppercase text-primary-foreground`}>{s.freq}</span><span className="rounded-full bg-muted px-2 py-0.5 text-[10.5px] text-muted-foreground">{s.country}</span></div>
      <h3 className="font-serif text-base leading-snug">{s.title}</h3>
      <p>{s.action}</p>
      <p className="rounded-lg bg-muted px-[9px] py-1.5"><strong>When:</strong> {s.when}</p>
      {s.only && <p className="text-xs text-muted-foreground">{s.only}</p>}
      <p className="text-xs">Official source: {s.src.map(([label, url], i) => <span key={url}>{i > 0 && " · "}<a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{label} ↗</a></span>)}</p>
    </article>)}</div></section>}

    {groups.map(([status, name, detail]) => {
      const list = applicable.filter(l => l.status === status);
      if (!list.length) return null;
      return <section key={status} id={`rules-${status}`} className="mt-10 scroll-mt-24">
        <div className="mb-4"><h2 className="flex items-center gap-2 font-serif text-[22px]"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${groupStyles[status].dot}`} />{name}</h2><p className="mt-1 text-[13px] text-muted-foreground">{detail}</p></div>
        {status === "coming" && <Timeline laws={applicable} />}
        <div className="grid items-start gap-4 md:grid-cols-2">{list.map(law => <GuideLawCard key={law.id} law={law} />)}</div>
      </section>;
    })}

    <section className="mt-10 border-t border-border pt-4">
      <Button variant="ghost" className="h-auto w-full justify-between whitespace-normal px-0 py-3 text-left font-serif text-lg hover:bg-transparent" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="excluded-rules">Not for you right now ({excluded.length})<ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} /></Button>
      {open && <div id="excluded-rules"><ul className="space-y-2 text-[13px] text-muted-foreground">{excluded.map(l => <li key={l.id}>{l.name} · {l.ref}</li>)}</ul><p className="mt-3 text-xs text-muted-foreground">Change your answers to see when these would apply.</p></div>}
    </section>
    <GuideFooter />
  </div>;
}