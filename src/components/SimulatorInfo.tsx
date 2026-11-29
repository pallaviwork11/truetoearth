import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DATASET_URL } from "./DataSourceNote";

export function SimulatorInfo() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      buttonRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="How to read the simulator"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
        className="sim-info-button"
      >
        <span aria-hidden="true" className="sim-info-glyph">i</span>
      </button>
      {open && typeof document !== "undefined" && createPortal(
        <aside
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="sim-info-panel"
        >
          <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-5">
            <h3 id={titleId} className="pr-2 font-serif text-[20px] leading-snug text-foreground">How to read the simulator</h3>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close how to read the simulator"
              onClick={() => setOpen(false)}
              className="sim-info-close"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <ul className="sim-info-panel-body space-y-3 px-5 pb-6 text-[14px] leading-relaxed text-foreground">
            <li><strong>The bars:</strong> each bar is 100% of a product type&apos;s environmental impact. Each colour shows how much one life-cycle stage contributes; the blue band is raw materials.</li>
            <li><strong>Impact:</strong> the official French environmental cost. It combines climate, water pollution, resource use and more, not only carbon.</li>
            <li><strong>0%, the typical brand:</strong> the middle brand among those with 30 or more products of that type. Its value per 100 g is shown on the card.</li>
            <li><strong>The % when you drag:</strong> how much lower that stage&apos;s impact is than the typical brand&apos;s, per 100 g. −62% means 62% less impact on that stage. Lower is better.</li>
            <li><strong>The stops:</strong> real levels already reached: the top 25% and top 10% of brands, and named brands.</li>
            <li><strong>Keep in mind:</strong> a cut on one stage is not the product&apos;s whole score. Per 100 g removes differences in garment weight.</li>
            <li><strong>Source:</strong> official French government data (<a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">data.gouv.fr</a>), updated 9 November 2026.</li>
          </ul>
        </aside>,
        document.body,
      )}
    </>
  );
}
