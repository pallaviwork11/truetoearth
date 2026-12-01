import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DATASET_URL } from "./DataSourceNote";

export function SimulatorInfo() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const titleId = useId();
  const panelId = useId();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return;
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
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      buttonRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const hiddenTransform = reducedMotion ? {} : mobile ? { y: 24 } : { x: 24 };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="How to read this"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="sim-info-button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="sim-info-bulb">
          <path className="sim-info-glass" d="M7.1 12.9C5.8 11.8 5 10.1 5.2 8.3c.3-3.2 3-5.5 6.3-5.5 3.5 0 6.3 2.5 6.5 5.7.1 1.7-.7 3.3-2 4.4-1 .8-1.5 1.7-1.6 2.8l-5.5.1c-.1-1.2-.7-2.1-1.8-2.9Z" />
          <path className="sim-info-filament" d="M9.2 13.8c.2-2.8-.6-4.3.2-5.4.7-.9 1.7.2 1.5 1.3-.2-1.5.2-2.8 1.2-2.7 1.2.1 1.1 1.8.7 3.1-.3 1.1.1 2.3.2 3.7M10 15.5l3.7-.1" />
          <path className="sim-info-base" d="m9 15.5 5.5-.1.2 3.8c-1.5 1.2-3.7 1.3-5.4.2Z" />
          <path className="sim-info-ridges" d="m9.2 16.8 5.3-.1m-5.2 1.6 5.3-.1" />
        </svg>
      </button>
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <motion.aside
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="false"
              aria-labelledby={titleId}
              className="sim-info-panel"
              initial={{ opacity: 0, ...hiddenTransform }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, ...hiddenTransform, transition: { duration: reducedMotion ? 0.15 : 0.2, ease: "easeIn" } }}
              transition={{ duration: reducedMotion ? 0.15 : 0.28, ease: reducedMotion ? "linear" : [0.22, 1, 0.36, 1] }}
            >
              <div className="sim-info-panel-header">
                <h3 id={titleId} className="pr-2 font-serif text-[20px] leading-snug text-foreground">How to read the simulator</h3>
                <button
                  type="button"
                  aria-label="Close how to read the simulator"
                  onClick={() => setOpen(false)}
                  className="sim-info-close"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <ul className="sim-info-panel-body space-y-3 px-5 pb-6 text-[14px] leading-relaxed text-foreground">
                <li><strong>What each bar shows:</strong> The environmental footprint of a typical brand for that product type. Each colour is one stage of the garment&apos;s life cycle, and its width shows that stage&apos;s share of the total footprint.</li>
                <li><strong>The nine life-cycle stages:</strong> Every garment goes through the same nine stages: raw materials (growing or producing the fibre), spinning (turning fibre into yarn), weaving &amp; knitting (turning yarn into fabric), finishing (dyeing and treatments), making (cutting and sewing), accessories (zips, buttons and trims), transport, use (washing and care at home) and end of life (what happens once it is discarded).</li>
                <li><strong>The starting point (0%):</strong> The typical brand. This is a benchmark profile built from the median value of each life-cycle stage in the official data, not a specific brand.</li>
                <li><strong>Using the handles:</strong> The two grey handles sit inside the raw materials band (blue) and the finishing band (green). For now, the simulator covers these two stages because they are the largest contributors to the footprint for every product type shown. Dragging a handle reduces only that stage; for example, cutting raw materials leaves spinning, finishing and every other stage unchanged.</li>
                <li><strong>Reading the percentage:</strong> The percentage shows how far that stage&apos;s impact falls below the typical brand. For example, −62% on raw materials means 62% less impact from raw materials. The lower the percentage, the better.</li>
                <li><strong>The stops:</strong> Each stop marks a level already reached by real brands in the official data, the best performers on that stage.</li>
                <li><strong>Scope:</strong> Values are measured per 100 g, so garments of different weights can be compared fairly.</li>
                <li><strong>Source:</strong> Official French government data on the environmental cost of clothing (<a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">data.gouv.fr</a>), updated 9 November 2026.</li>
              </ul>
            </motion.aside>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
