import { THEMES, type ResolvedLaw } from "@/data/guide-rules";
import { dateYears } from "@/lib/guide";
import { ClayIcon } from "./GuideShared";

export const groupStyles = {
  now: { dot: "bg-secondary", border: "border-t-secondary", stamp: "bg-secondary" },
  voluntary: { dot: "bg-eco", border: "border-t-eco", stamp: "bg-eco" },
  coming: { dot: "bg-primary", border: "border-t-primary", stamp: "bg-primary" },
  expected: { dot: "bg-guide-expected", border: "border-t-guide-expected", stamp: "bg-guide-expected" },
  notlaw: { dot: "bg-guide-notlaw", border: "border-t-guide-notlaw", stamp: "bg-guide-notlaw" },
};
export function GuideLawCard({ law }: { law: ResolvedLaw }) {
  const style = groupStyles[law.status];
  const theme = (THEMES as Record<string, string[]>)[law.theme];
  const firstYear = law.dates.flatMap(([, value]) => dateYears(value))[0];
  const stamp = law.status === "coming" ? `FROM ${firstYear ?? "DATE TO COME"}` : { now: "REQUIRED NOW", voluntary: "VOLUNTARY", expected: "PLANNED", notlaw: "NOT LAW" }[law.status];
  return <article className={`min-w-0 rounded-2xl border border-border border-t-4 bg-card p-5 shadow-soft ${style.border}`}>
    <div className="flex flex-wrap items-center gap-2">
      <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold text-card ${style.stamp}`}>{stamp}</span>
      <span className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground"><ClayIcon name={theme?.[1] ?? "leaf"} className="h-5 w-5" />{theme?.[0]}</span>
    </div>
    <div className="mt-4 flex items-center gap-3"><ClayIcon name={law.icon} /><div className="min-w-0"><h3 className="font-serif text-lg leading-snug">{law.name}</h3><p className="mt-1 break-words text-xs text-muted-foreground">{law.ref}</p></div></div>
    <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{law.what}</p>
    <div className="mt-4 rounded-lg bg-muted p-3 text-[13px] leading-relaxed"><span className="font-semibold">Why you: </span>{law.why}</div>
    <ul className="mt-4 list-disc space-y-2 pl-4 text-[13px] leading-relaxed">{law.todo.map((item, i) => <li key={i}>{item}</li>)}</ul>
    <div className="mt-4 flex flex-wrap gap-2">{law.dates.map(([label, value], i) => <span key={i} className="max-w-full rounded-lg border border-border px-2.5 py-1.5 text-[11px]">{label}: <strong>{value}</strong></span>)}</div>
    {law.extra && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{law.extra}</p>}
    {law.flag && <p className="mt-3 rounded-lg bg-guide-warning p-3 text-xs leading-relaxed text-guide-warning-text">Not fully confirmed: {law.flag}</p>}
    <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-xs text-muted-foreground"><span>Official source:</span>{law.src.map(([title, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline decoration-border underline-offset-2 hover:text-foreground">{title} ↗</a>)}</div>
  </article>;
}