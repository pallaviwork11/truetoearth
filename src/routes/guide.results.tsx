import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { GROUPS, EMPLOYEE_BANDS, TURNOVER_BANDS, DEADLINE_TEXT, evaluate, type ResolvedLaw } from "@/data/guide-rules";
import { choiceLabel, dateYears, nextDeadlines, toAnswers } from "@/lib/guide";
import { potSvg } from "@/lib/potSvg";
import { GuideFooter, GuideHeader, ClayIcon } from "@/components/GuideShared";
import { GuideLawCard, groupStyles } from "@/components/GuideLawCard";
import { Button } from "@/components/ui/button";
import { canonical } from "@/lib/seo";

const title = "Your fashion sustainability rules | True to Earth";
const description = "Your applicable sustainability laws, upcoming deadlines and voluntary actions, based on your business answers.";
export const Route = createFileRoute("/guide/results")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: canonical("/guide/results") }] }),
  component: Results,
});

function Timeline({ laws }: { laws: ResolvedLaw[] }) {
  return <div className="mb-6">
    <div className="relative grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div className="absolute inset-x-8 top-6 hidden border-t-2 border-dotted border-border lg:block" aria-hidden="true" />
      {[2027, 2028, 2029, 2030].map(year => <div key={year} className="relative min-w-0">
        <div className="relative mb-3 flex h-14 items-center justify-center"><ClayIcon name="pebble" className="absolute h-14 w-24 opacity-40" /><span className="relative font-serif text-xl">{year}</span></div>
        <div className="space-y-2">{laws.filter(l => l.status === "now" || l.status === "coming" || l.status === "expected").flatMap(l => l.dates.filter(([, value]) => dateYears(value).includes(year)).map(([label, value], i) => <p key={`${l.id}-${i}`} className={`rounded-lg border bg-card p-3 text-xs leading-relaxed ${l.status === "expected" ? "border-dashed border-guide-expected text-muted-foreground" : "border-border"}`}>{l.name} / {label}: {value}</p>))}</div>
      </div>)}
    </div>
    <p className="mt-3 text-xs text-muted-foreground">Solid boxes are set in law. Dashed boxes are plans or estimates.</p>
  </div>;
}

function Results() {
  const search = Route.useSearch(), answers = toAnswers(search);
  const laws = evaluate(answers), applicable = laws.filter(l => l.applies), excluded = laws.filter(l => !l.applies);
  const [today, setToday] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { setToday(Date.now()); }, []);
  const deadlines = today === null ? [] : nextDeadlines(laws, today);
  const groups = GROUPS as [ResolvedLaw["status"], string, string, string, string][];
  return <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 md:py-12">
    <svg className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
      <defs>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="#322C28" floodOpacity="0.16" /></filter>
        <filter id="clay" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="noise" /><feDisplacementMap in="SourceGraphic" in2="noise" scale="0.8" /></filter>
      </defs>
    </svg>
    <GuideHeader step={2} title="Your rules at a glance" />
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-border bg-card px-3 py-2 text-[13px]">
      <p className="min-w-0 text-muted-foreground">Viewing: {choiceLabel("role", answers.role)} · based in {choiceLabel("base", answers.base)} · sells in {[...answers.markets].map(v => choiceLabel("markets", v)).join(", ")} · {[...answers.products].map(v => choiceLabel("products", v)).join(", ")} · {EMPLOYEE_BANDS[answers.emp]} employees · turnover {TURNOVER_BANDS[answers.turn]}</p>
      <Button asChild variant="link" className="h-auto shrink-0 p-0 text-[13px]"><Link to="/guide" search={search} onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}>Change answers →</Link></Button>
    </div>

    <section className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Rules by status">
      {groups.map(([status, name, , color]) => <Button key={status} variant="ghost" onClick={() => document.getElementById(`rules-${status}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })} className="h-auto min-w-0 flex-col gap-2 whitespace-normal rounded-2xl border border-border bg-card p-4 shadow-soft transition-transform hover:-translate-y-1 hover:bg-card hover:shadow-lift">
        <span className="flex h-[82px] w-[70px] items-center justify-center [&_svg]:!h-[82px] [&_svg]:!w-[70px]" dangerouslySetInnerHTML={{ __html: potSvg(color, status) }} />
        <span className="font-serif text-3xl">{applicable.filter(l => l.status === status).length}</span>
        <span className="min-h-10 text-center text-sm">{name}</span>
      </Button>)}
    </section>

    {deadlines.length > 0 && <section className="mt-9"><h2 className="font-serif text-[22px]">Your next deadlines</h2><div className="mt-4 grid gap-4 md:grid-cols-3">{deadlines.map(d => <article key={`${d.law.id}-${d.label}`} className="rounded-2xl border border-border bg-card p-5 shadow-soft"><div className="flex items-center gap-3"><ClayIcon name="pebble" className="h-10 w-10" /><h3 className="font-serif text-xl">{d.value}</h3></div><p className="mt-3 text-[13px] font-bold leading-relaxed">{DEADLINE_TEXT[`${d.law.id}|${d.label}`] ?? d.label}</p><p className="mt-1 text-xs text-muted-foreground">{d.law.name.replace(/^France: /, "")}</p><p className="mt-2 text-xs font-medium text-secondary">in {d.days} days</p></article>)}</div></section>}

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