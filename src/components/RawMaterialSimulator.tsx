import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { createPortal } from "react-dom";
import data from "../data/simulator.json";
import { SimulatorInfo } from "./SimulatorInfo";
import spool from "../assets/clay-cut-spool.png";
import medalBronze from "../assets/clay-cut-medal-bronze.png";
import medalSilver from "../assets/clay-cut-medal-silver.png";
import medalStar from "../assets/clay-cut-medal-star.png";
import leaf from "../assets/clay-cut-leaf.png";
import kOrganic from "../assets/clay-key-organic.png";
import kRecycled from "../assets/clay-key-recycled.png";
import kFibres from "../assets/clay-key-fibres.png";
import kDyeing from "../assets/clay-key-dyeing.png";
import kLocal from "../assets/clay-key-local.png";

const DRIVERS: Record<string, { icon: string; bg: string }> = {
  organic: { icon: kOrganic, bg: "rgba(163,177,138,0.28)" },
  fibres: { icon: kFibres, bg: "rgba(163,177,138,0.28)" },
  recycled: { icon: kRecycled, bg: "rgba(192,107,79,0.18)" },
  dyeing: { icon: kDyeing, bg: "rgba(216,155,74,0.24)" },
  local: { icon: kLocal, bg: "rgba(226,170,160,0.32)" },
};

type Checkpoint = {
  type: string; label: string; value_per_100g: number; reduction_pct: number;
  products?: number; website?: string; segment?: string; key_driver?: { type: string; label: string }; what_they_do?: (string | { text: string; text_md?: string; source?: string })[];
};
type StageData = { median_per_100g: number; checkpoints: Checkpoint[] };
type SimType = {
  label_en: string; brands_ranked: number;
  stage_totals?: Record<string, number>;
  stage_shares_pct?: Record<string, number>;
  bars_basis?: { brands: number; products: number };
  stages: Record<string, StageData>;
};
// Typical-brand profile (median per stage, per 100 g), in STAGES order; bars show each stage's share of its sum.
const TYPICAL: Record<string, number[]> = {
  "T-shirts & polos": [169.5, 23.9, 16.7, 138.8, 11.2, 0.4, 10.8, 134.4, 30.9],
  "Jumpers & knitwear": [212.6, 19.9, 18.6, 127.1, 5.5, 0.3, 12.6, 45.0, 33.9],
  "Jeans": [240.3, 25.2, 38.7, 163.6, 40.3, 16.3, 11.2, 67.4, 27.8],
  "Socks": [166.4, 13.8, 9.6, 92.9, 8.7, 0.0, 8.5, 57.1, 33.2],
  "Boxers & briefs (knitted)": [163.8, 26.1, 18.9, 150.8, 23.3, 0.0, 10.5, 145.2, 33.3],
  "Coats & jackets": [175.0, 12.8, 34.8, 99.9, 14.0, 43.5, 12.6, 13.8, 49.5],
};
type Stop = { pct: number; items: Checkpoint[] };

const STAGES: [string, string, string][] = [
  ["raw_materials", "Raw materials", "#5D75BC"],
  ["spinning", "Spinning", "#CD8D53"],
  ["weaving_knitting", "Weaving_Knitting", "#9B74B3"],
  ["finishing", "Finishing", "#A8A765"],
  ["making", "Making", "#6299A0"],
  ["accessories", "Accessories", "#C9A54A"],
  ["transport", "Transport", "#C07194"],
  ["use", "Use", "#6B6094"],
  ["end_of_life", "End of life", "#BE9F75"],
];
const SLIDER_STAGES = ["raw_materials", "finishing"] as const;
type SliderStage = (typeof SLIDER_STAGES)[number];
const ORDER = ["Boxers & briefs (knitted)", "Socks", "Jeans", "Coats & jackets", "Jumpers & knitwear", "T-shirts & polos"];

const CLAY_SEEDS = [7, 11, 13, 17, 19, 23];
const TYPES: SimType[] = ORDER.map((l) => (data.types as SimType[]).find((t) => t.label_en === l)!).filter(Boolean);

export function buildStops(checkpoints: Checkpoint[]): Stop[] {
  const sorted = [...checkpoints].sort((a, b) => a.reduction_pct - b.reduction_pct || b.value_per_100g - a.value_per_100g);
  const stops: Stop[] = [{ pct: 0, items: [] }];
  for (const c of sorted) {
    const last = stops[stops.length - 1]!;
    if (last.pct === c.reduction_pct) last.items.push(c);
    else stops.push({ pct: c.reduction_pct, items: [c] });
  }
  return stops;
}

const nearest = (stops: Stop[], cut: number) =>
  stops.reduce((b, s) => (Math.abs(s.pct - cut) < Math.abs(b.pct - cut) ? s : b), stops[0]!);

// native thumb centre for value v (0..100) on a track of width 100% with 14px thumb
const pos = (v: number) => `calc(7px + (100% - 14px) * ${v / 100})`;

const isSliderKey = (k: string): k is SliderStage => (SLIDER_STAGES as readonly string[]).includes(k);

type Cuts = Record<string, Record<SliderStage, number>>;

export function RawMaterialSimulator({ compact = false, segmentNote = false }: { compact?: boolean; segmentNote?: boolean } = {}) {
  const stopsByType = useMemo(
    () => TYPES.map((t) => ({
      raw_materials: buildStops(t.stages["raw_materials"]!.checkpoints),
      finishing: buildStops(t.stages["finishing"]!.checkpoints),
    })),
    [],
  );
  const [cuts, setCuts] = useState<Cuts>(() =>
    Object.fromEntries(TYPES.map((t) => [t.label_en, { raw_materials: 0, finishing: 0 }])),
  );
  const [active, setActive] = useState(TYPES.length - 1);
  const [drag, setDrag] = useState<string | null>(null);
  const [tip, setTip] = useState<{ text: string | (() => string); x: number; top: number; bottom: number } | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const cutsRef = useRef(cuts);
  cutsRef.current = cuts;
  const legendRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  const showTip = (e: React.MouseEvent, text: string | (() => string)) => {
    const b = (e.currentTarget as HTMLElement).closest("[data-bar]")!.getBoundingClientRect();
    setTip({ text, x: e.clientX, top: b.top, bottom: b.bottom });
  };
  const segTip = (t: SimType, k: string, l: string, shown: number) => () => {
    const c = isSliderKey(k) ? cutsRef.current[t.label_en]![k] : 0;
    return c > 0
      ? `${t.label_en} · ${l}: ${(shown * (1 - c / 100)).toFixed(1)}% after a −${c}% cut (from ${shown.toFixed(1)}% for the typical brand)`
      : `${t.label_en} · ${l}: ${shown.toFixed(1)}% of the typical brand's footprint`;
  };
  const setCut = (i: number, st: SliderStage, cut: number) => {
    const name = TYPES[i]!.label_en;
    setCuts((c) => ({ ...c, [name]: { ...c[name]!, [st]: cut } }));
    setActive(i);
  };

  const ticks = Array.from({ length: 11 }, (_, i) => i * 10);

  return (
    <section ref={cardRef} className="simulator-shell rounded-2xl border border-border/60 bg-card px-[18px] pb-[18px] pt-[25px]">
      <div className="flex items-center justify-between gap-6 max-sm:flex-col max-sm:items-start">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: "#869176" }} />
            <span className="text-[16px] font-semibold uppercase" style={{ color: "#C86542", letterSpacing: "0.12em" }}>Simulator</span>
            <img src={spool} alt="" aria-hidden="true" width={200} height={150} loading="lazy" className="ml-auto h-auto w-[96px] shrink-0 object-contain sm:hidden max-[399px]:hidden" />
          </div>
          <h2 className="mt-2 font-serif text-[20px] leading-snug text-foreground">How far can you cut raw materials and finishing?</h2>
          <p className="mt-1 text-[13px] text-muted-foreground max-sm:text-[14px]">
            Each bar shows the typical brand&apos;s footprint for that product type, split across the nine life-cycle stages.
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground max-sm:text-[14px]">
            Drag the handles to cut raw materials or finishing (the lower the %, the better). 0% is the typical brand; every stop is a cut real brands have already reached. <SimulatorInfo />
          </p>
          {segmentNote && <p className="mt-1 text-[12px] text-muted-foreground sm:hidden">The simulator uses all brands in the official data, not only this segment.</p>}
        </div>
        <img src={spool} alt="Handmade clay spool of terracotta thread beside a folded clay fabric swatch and clay buttons" width={200} height={150} loading="lazy" className={`${compact ? "max-h-[110px]" : "h-[120px]"} w-auto shrink-0 object-contain max-sm:hidden`} />
      </div>

      {/* Chart */}
      <div className={`${compact ? "mt-4" : "mt-[28px]"} shrink-0 rounded-xl bg-white overflow-x-hidden`}>
        <div ref={chartRef} className={`relative px-3 ${compact ? "pb-0" : "pb-3"}`} onMouseLeave={() => setTip(null)}>
          <div ref={legendRef} className={`${compact ? "mb-[26px]" : "mb-[34px]"} flex flex-wrap justify-center gap-x-4 gap-y-1 max-sm:grid max-sm:grid-cols-3 max-sm:gap-x-2 max-sm:gap-y-1.5`}>
            {STAGES.map(([k, l, c]) => (
              <span key={k} className="flex min-w-0 items-center gap-1.5 text-[12px] text-foreground max-sm:[overflow-wrap:anywhere]">
                <span className="sim-dot clay-tex relative overflow-hidden inline-block h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: c }} />{l}
              </span>
            ))}
          </div>

          <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
            {CLAY_SEEDS.map((seed, n) => (
              <filter key={seed} id={`clay-edge-${n}`}>
                <feTurbulence type="fractalNoise" baseFrequency="0.015 0.2" numOctaves={2} seed={seed} result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="m" />
                <feDisplacementMap in="SourceGraphic" in2="m" scale={2.5} xChannelSelector="R" yChannelSelector="G" />
              </filter>
            ))}
          </svg>
          <div className="grid grid-cols-[max-content_1fr] gap-x-3 max-sm:grid-cols-1">
            {TYPES.map((t, i) => {
              const vals = TYPICAL[t.label_en] ?? [];
              const src: Record<string, number> = Object.fromEntries(STAGES.map(([k], j) => [k, vals[j] ?? 0]));
              const total = STAGES.reduce((a, [k]) => a + (src[k] ?? 0), 0);
              let left = 0;
              return (
                <div key={t.label_en} className="contents">
                  <div className="flex h-[38px] items-center justify-end whitespace-nowrap text-right text-[13px] font-semibold leading-tight text-foreground max-sm:mt-[18px] max-sm:h-auto max-sm:justify-start max-sm:whitespace-normal max-sm:text-left max-sm:text-[14px] max-sm:first:mt-0">
                    <button type="button" onClick={() => setActive(i)} className={`max-sm:min-h-11 max-sm:text-left ${i === active ? "underline underline-offset-4" : ""}`}>
                      {t.label_en}
                    </button>
                  </div>
                  <div className="sim-row relative flex h-[38px] items-center max-sm:h-[44px]">
                    <Grid ticks={ticks} />
                    <div data-bar className="sim-bar relative h-[28px] w-full max-sm:h-[30px]">
                      <div aria-hidden="true" className="clay-segments pointer-events-none absolute inset-0" style={{ filter: `url(#clay-edge-${i % CLAY_SEEDS.length})` }}>
                        {(() => {
                          let vl = 0;
                          return STAGES.map(([k, , color], si) => {
                            const share = ((src[k] ?? 0) / total) * 100;
                            const l0 = vl;
                            vl += share;
                            if (share === 0) return null;
                            return <div key={k} className={`sim-seg absolute inset-y-0${si > 0 ? " sim-seg-joined" : ""}`} style={{ left: `${l0}%`, width: `${share}%`, backgroundColor: color }} />;
                          });
                        })()}
                        <div className="clay-overlay" />
                      </div>
                      {STAGES.map(([k, l, color], si) => {
                        const share = ((src[k] ?? 0) / total) * 100;
                        const shown = share;
                        const l0 = left;
                        left += share;
                        const tipText = segTip(t, k, l, shown);
                        const isSlider = (SLIDER_STAGES as readonly string[]).includes(k);
                        if (share === 0) return null;
                        return (
                          <div
                            key={k}
                            className="group absolute inset-y-0"
                            data-pressed={drag === `${i}-${k}` ? "true" : undefined}
                            style={{ left: `${l0}%`, width: `${share}%`, borderTopLeftRadius: si === 0 ? 13 : 0, borderBottomLeftRadius: si === 0 ? 13 : 0, borderTopRightRadius: si === STAGES.length - 1 ? 13 : 0, borderBottomRightRadius: si === STAGES.length - 1 ? 13 : 0 }}
                            onMouseMove={(e) => {
                              if (!(e.target as HTMLElement).dataset["dot"]) showTip(e, tipText);
                            }}
                          >
                            {isSlider && (
                              <Slider
                                id={`${i}-${k}`}
                                color={color}
                                stops={stopsByType[i]![k as SliderStage]}
                                cut={cuts[t.label_en]![k as SliderStage]}
                                onCut={(c) => setCut(i, k as SliderStage, c)}
                                dragging={drag === `${i}-${k}`}
                                setDrag={setDrag}
                                onDotTip={showTip}
                                label={`${t.label_en} ${l} cut`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
            <div />
            <div className={`relative ${compact ? "h-8" : "h-9"} text-[11px] text-muted-foreground`}>
              {[0, 25, 50, 75, 100].map((v) => (
                <span key={`m${v}`} className="absolute -translate-x-1/2 sm:hidden" style={{ left: `${v}%`, top: 4 }}>{v}%</span>
              ))}
              {ticks.map((v, j) => (
                <span key={v} className="absolute -translate-x-1/2 max-sm:hidden" style={{ left: `${v}%`, top: j % 2 ? 18 : 4 }}>{v}%</span>
              ))}
            </div>
          </div>

          {tip && <Tip tip={tip} legendRef={legendRef} cardRef={cardRef} />}
        </div>
      </div>

      {/* Panel */}
      <div className="mt-4">
        <div className="text-[13px] font-medium text-foreground">{TYPES[active]!.label_en}</div>
        <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2">
          {SLIDER_STAGES.map((st) => (
            <StageCard key={st} type={TYPES[active]!} stage={st} stops={stopsByType[active]![st]} cut={cuts[TYPES[active]!.label_en]![st]} />
          ))}
        </div>
      </div>

    </section>
  );
}

// Fixed-position portal tooltip: above the bar (clearing the handle bubble), flips below
// if it would overlap the legend or leave the card/viewport; shifted to stay 8px inside.
function Tip({ tip, legendRef, cardRef }: {
  tip: { text: string | (() => string); x: number; top: number; bottom: number };
  legendRef: React.RefObject<HTMLDivElement | null>; cardRef: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<{ left: number; top: number } | null>(null);
  const text = typeof tip.text === "function" ? tip.text() : tip.text;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth, h = el.offsetHeight, pad = 8;
    const legendBottom = legendRef.current?.getBoundingClientRect().bottom ?? 0;
    const cardTop = cardRef.current?.getBoundingClientRect().top ?? 0;
    let top = tip.top - 32 - h; // 32px leaves room for the value bubble above the bar
    if (top < Math.max(legendBottom, cardTop, 0) + pad) top = tip.bottom + pad;
    top = Math.min(top, window.innerHeight - h - pad);
    const left = Math.max(pad, Math.min(tip.x + 12, window.innerWidth - w - pad));
    setP({ left, top });
  }, [tip, text, legendRef, cardRef]);
  if (typeof document === "undefined") return null;
  const [a, b] = text.split(" (from");
  return createPortal(
    <div
      ref={ref}
      className="pointer-events-none fixed z-50 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[11px] text-background shadow-soft"
      style={{ left: p?.left ?? -9999, top: p?.top ?? -9999 }}
    >
      {a}
      {b !== undefined && <span className="opacity-60"> (from{b}</span>}
    </div>,
    document.body,
  );
}

function Grid({ ticks }: { ticks: number[] }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {ticks.map((v) => (
        <span key={v} className="absolute inset-y-0 w-px bg-border" style={{ left: `${v}%` }} />
      ))}
    </div>
  );
}

const SPRING = { type: "spring", stiffness: 260, damping: 22, mass: 0.9 } as const;
const PLAIN = { duration: 0.12, ease: "easeOut" } as const;

function Slider(props: {
  id: string; color: string; stops: Stop[]; cut: number; onCut: (c: number) => void;
  dragging: boolean; setDrag: (s: string | null) => void;
  onDotTip: (e: React.MouseEvent, t: string | (() => string)) => void; label: string;
}) {
  const { id, stops, cut, onCut, dragging, setDrag, onDotTip, label } = props;
  const v = 100 - cut;
  const idx = stops.findIndex((s) => s.pct === cut);
  const minV = 100 - stops[stops.length - 1]!.pct;
  const reduced = useReducedMotion();
  const mv = useMotionValue(v);
  const left = useTransform(mv, (x) => pos(x));
  const bubbleLeft = useTransform(mv, (x) => `max(20px, ${pos(x)})`);
  const vel = useVelocity(mv);
  const rotate = useSpring(useTransform(vel, (x) => (reduced ? 0 : Math.max(-6, Math.min(6, x / 40)))), { stiffness: 300, damping: 25 });
  const [hover, setHover] = useState(false);
  const [focusRing, setFocusRing] = useState(false);
  const bounce = useAnimationControls();
  const first = useRef(true);
  useEffect(() => {
    const c = animate(mv, v, reduced ? PLAIN : SPRING);
    if (first.current) first.current = false;
    else if (!reduced && idx >= 0) void bounce.start({ scale: [1.1, 1], transition: { duration: 0.35, ease: "easeOut" } });
    return () => c.stop();
  }, [v]); // eslint-disable-line react-hooks/exhaustive-deps
  const squish = reduced
    ? { scaleX: 1, scaleY: 1, transition: PLAIN }
    : dragging
      ? { scaleX: 1.15, scaleY: 0.9, transition: SPRING }
      : { scaleX: hover ? 1.06 : 1, scaleY: hover ? 1.06 : 1, transition: { type: "spring", stiffness: 260, damping: 12, mass: 0.9 } as const };
  return (
    <>
      <motion.div
        className="clay-cut pointer-events-none absolute inset-y-0 right-0"
        style={{
          left,
          backgroundColor: "#EFE6DA",
          backgroundImage: `linear-gradient(${props.color}4D, ${props.color}4D)`,
        }}
      >
        <div className="clay-overlay" />
      </motion.div>
      {stops.map((s, j) =>
        j === idx ? (
          <span key={`p${s.pct}-${cut}`} aria-hidden="true" className="sim-stop-pulse pointer-events-none absolute top-1/2 z-20 h-2 w-2 rounded-full bg-white" style={{ left: pos(100 - s.pct) }} />
        ) : (
          <button
            key={s.pct}
            type="button"
            data-dot="1"
            tabIndex={-1}
            aria-label={`Cut ${s.pct}%`}
            onClick={() => onCut(s.pct)}
            onMouseMove={(e) => onDotTip(e, s.pct === 0 ? "0%" : `${s.items.map((c) => c.label).join(", ")} · −${s.pct}%`)}
            className={`absolute top-1/2 z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow transition-opacity ${dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
            style={{ left: pos(100 - s.pct) }}
          />
        ),
      )}
      <motion.div aria-hidden="true" className="pointer-events-none absolute top-1/2 z-[25] h-[40px] w-[16px] max-sm:h-[44px] max-sm:w-[18px]" style={{ left, x: "-50%", y: "-50%" }}>
        <motion.div animate={bounce} className="h-full w-full">
          <motion.div animate={squish} style={{ rotate }} className={`sim-handle h-full w-full${focusRing ? " sim-handle-focus" : ""}${dragging ? " sim-handle-drag" : ""}`} />
        </motion.div>
      </motion.div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={v}
        aria-label={label}
        aria-valuetext={`−${cut}%`}
        className="sim-range absolute inset-0 z-30 h-full w-full"
        onChange={(e) => {
          const nv = Math.max(minV, Number(e.target.value));
          onCut(nearest(stops, 100 - nv).pct);
        }}
        onKeyDown={(e) => {
          let n = idx;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") n = Math.min(stops.length - 1, idx + 1);
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") n = Math.max(0, idx - 1);
          else if (e.key === "Home") n = 0;
          else if (e.key === "End") n = stops.length - 1;
          else return;
          e.preventDefault();
          onCut(stops[n]!.pct);
        }}
        onPointerDown={() => setDrag(id)}
        onPointerUp={() => setDrag(null)}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => setFocusRing(e.currentTarget.matches(":focus-visible"))}
        onBlur={() => { setDrag(null); setFocusRing(false); }}
      />
      <motion.span
        className={`pointer-events-none absolute -top-7 z-[35] rounded-md bg-foreground px-1.5 py-0.5 text-[11px] font-medium text-background transition-opacity ${dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
        style={{ left: bubbleLeft, x: "-50%" }}
      >
        {cut === 0 ? "0%" : `−${cut}%`}
      </motion.span>
    </>
  );
}

// Bands compare exact value_per_100g against the slider's level checkpoints.
const levelValue = (all: Checkpoint[], re: RegExp) =>
  all.find((c) => c.type === "level" && re.test(c.label))?.value_per_100g;
export function brandBand(all: Checkpoint[], c: Checkpoint): 10 | 25 | null {
  const v10 = levelValue(all, /10%/), v25 = levelValue(all, /25%/);
  if (v10 !== undefined && c.value_per_100g <= v10) return 10;
  if (v25 !== undefined && c.value_per_100g <= v25) return 25;
  return null;
}
// Deepest -> gold star medal; 2nd -> silver; 3rd -> bronze; every other stop -> leaf.
export function depthKind(all: Checkpoint[], stop: Stop): "leaf" | "bronze" | "silver" | "star" {
  const pcts = [...new Set(all.map((c) => c.reduction_pct))].sort((a, b) => b - a);
  if (stop.pct === pcts[0]) return "star";
  if (stop.pct === pcts[1]) return "silver";
  if (stop.pct === pcts[2]) return "bronze";
  return "leaf";
}
const depthIcon = (all: Checkpoint[], stop: Stop) =>
  ({ leaf, bronze: medalBronze, silver: medalSilver, star: medalStar })[depthKind(all, stop)];

// A rounded reduction may group distinct values; prefer the level, then the first brand.
export function stopValue(stop: Stop): number | undefined {
  return (stop.items.find((c) => c.type === "level") ?? stop.items[0])?.value_per_100g;
}

function StageCard({ type, stage, stops, cut }: { type: SimType; stage: SliderStage; stops: Stop[]; cut: number }) {
  const sd = type.stages[stage]!;
  const color = stage === "raw_materials" ? "#5383EC" : "#B9C677";
  const title = stage === "raw_materials" ? "Raw materials" : "Finishing";
  const idx = Math.max(0, stops.findIndex((s) => s.pct === cut));
  const stop = stops[idx]!;
  const next = stops[idx + 1];
  const level = stop.items.find((c) => c.type === "level");
  const brands = stop.items.filter((c) => c.type === "brand");
  const median = sd.median_per_100g;
  const exactValue = stopValue(stop);
  const icon = depthIcon(sd.checkpoints, stop);
  const bands = brands.map((b) => brandBand(sd.checkpoints, b));
  const sameBand = bands.length > 0 && bands.every((x) => x === bands[0]) ? bands[0] : undefined;
  const mixed = sameBand === undefined;
  const brandSentence = !mixed && sameBand
    ? `${brands.length === 1 ? "This brand is" : "These brands are"} within the top ${sameBand}% of brands for ${type.label_en} (${type.brands_ranked} brands compared).`
    : null;

  return (
    <div className="rounded-xl border border-border/60 bg-card p-4" style={{ borderTop: `3px solid ${color}` }}>
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</div>
      <div className="mt-1 text-[28px] font-medium leading-none text-foreground">{cut === 0 ? "0%" : `−${cut}%`}</div>
      <p className="mt-3 text-[13px] text-foreground">
        Typical {type.label_en} brand (median of {type.brands_ranked} brands): {median} per 100 g.{cut > 0 && exactValue !== undefined && ` At −${cut}%: ${exactValue.toFixed(1)} per 100 g.`}
      </p>
      {cut > 0 && level && (
        <div className="mt-3 flex items-center gap-3">
          <img src={icon} alt="" aria-hidden="true" width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 object-contain" />
          <p className="text-[13px] text-foreground">
            That is the level of the {level.label.toLowerCase()} for {type.label_en} ({type.brands_ranked} brands compared).
          </p>
        </div>
      )}
      {cut > 0 && brands.length > 0 && (
        <div className="mt-3">
          {(!level || brandSentence) && (
            <div className="flex items-center gap-3 pt-3">
              {!level && <img src={icon} alt="" aria-hidden="true" width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 object-contain" />}
              {brandSentence && <p className="text-[13px] text-foreground">{brandSentence}</p>}
            </div>
          )}
          <div className="mt-2 space-y-2">
            {brands.map((b, bi) => (
              <div key={b.label} className="rounded-lg bg-muted px-3 py-2">
                {mixed && bands[bi] && (
                  <div className="text-[11px] font-medium text-primary">Within the top {bands[bi]}%</div>
                )}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-foreground">
                  {b.website ? (
                    <a href={b.website} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{b.label}</a>
                  ) : <span>{b.label}</span>}
                  <span>· −{b.reduction_pct}%</span>
                  {b.segment && <span className="inline-flex rounded-full border border-border px-2 py-0.5 text-[11px] font-normal text-muted-foreground">{b.segment}</span>}
                  {b.key_driver && (
                    <span className="inline-flex items-center gap-1 rounded-full py-0.5 pl-0.5 pr-2 text-[11px] font-medium text-foreground" style={{ background: DRIVERS[b.key_driver.type]?.bg ?? "var(--muted)" }}>
                      {DRIVERS[b.key_driver.type] && <img src={DRIVERS[b.key_driver.type]!.icon} alt="" aria-hidden="true" width={28} height={28} loading="lazy" className="h-7 w-7 object-contain" />}
                      {b.key_driver.label}
                    </span>
                  )}
                </div>
                {(
                  <>
                    <div className="mt-1 text-xs text-muted-foreground">{b.value_per_100g} per 100 g · {b.products} products</div>
                    {b.what_they_do && b.what_they_do.length > 0 ? (
                      <>
                      <div className="mt-1 text-xs font-medium text-foreground">How they do it</div>
                      <ul className="mt-0.5 list-disc pl-4 text-xs text-foreground">
                        {b.what_they_do.slice(0, 3).map((w, wi) => {
                          const it: { text: string; text_md?: string; source?: string } = typeof w === "string" ? { text: w } : w;
                          return (
                            <li key={wi}>
                              {(it.text_md ?? it.text).split(/\*\*(.+?)\*\*/g).map((part, pi) => (pi % 2 ? <strong key={pi} className="font-semibold">{part}</strong> : part))}
                              {it.source && (
                                <>{" "}<a href={it.source} target="_blank" rel="noopener noreferrer" className="text-[11px] text-muted-foreground underline underline-offset-2">source</a></>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                      </>
                    ) : (
                      <div className="mt-1 text-xs text-muted-foreground">Research in progress.</div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="mt-3 text-xs text-muted-foreground">
        {next
          ? `Next stop: ${next.items.map((c) => c.label).join(", ")} at −${next.pct}%.`
          : "You've reached the lowest level in the data for this product type."}
      </p>
    </div>
  );
}
