import { CreditLine } from "./DataSourceNote";
import { CHECKED_ON } from "@/data/guide-rules";
import scales from "@/assets/guide/scales.png.asset.json";

const assets = import.meta.glob<{ default: { url: string } }>("/src/assets/guide/*.asset.json", { eager: true });
export function ClayIcon({ name, className = "h-16 w-16" }: { name: string; className?: string }) {
  const asset = assets[`/src/assets/guide/${name}.png.asset.json`];
  return asset ? <img src={asset.default.url} alt="" aria-hidden="true" className={`shrink-0 object-contain ${className}`} /> : null;
}
export function GuideHeader({ step, title, subtitle }: { step: number; title: string; subtitle?: string }) {
  return <section className="flex items-start justify-between gap-5">
    <div className="min-w-0">
      <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-widest text-secondary"><span className="h-2 w-2 shrink-0 rounded-full bg-eco" />Sustainability guide · Step {step} of 2</div>
      <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
    <img src={scales.url} alt="Handmade clay scales of justice with terracotta and sage pans and a leaf" className="hidden h-[140px] w-auto shrink-0 object-contain sm:block" />
  </section>;
}
export function GuideFooter() {
  return <footer className="mt-10 border-t border-border pt-4">
    <p className="text-xs leading-relaxed text-muted-foreground">This is a guide, not legal advice. Statuses checked on official sources (EUR-Lex, European Commission, Légifrance, French ministry, national official journals) on {CHECKED_ON}. Laws change; always check the linked text before acting.</p>
    <div className="mt-4"><CreditLine /></div>
  </footer>;
}