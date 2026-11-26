import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import { communityIcons } from "@/components/community-icons";
import { reactionLabels, type Reaction } from "@/lib/community";
import { reactionPeople, type Reactor } from "@/lib/named-reactions";

export function ReactionChip({ reaction, reactors, onToggle }: { reaction: Reaction; reactors: Reactor[]; onToggle: () => void }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const held = useRef(false);
  const clearTimer = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const mine = reactors.some(r => r.is_self);
  const details = `${reactionPeople(reactors)} reacted with ${reactionLabels[reaction].toLowerCase()}`;
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverAnchor asChild>
      <Button variant="ghost" className={`h-8 gap-1 rounded-full border px-2 text-xs touch-pan-y ${mine ? "border-primary bg-primary/10" : "border-transparent bg-muted/60"}`}
        aria-pressed={mine} aria-label={`${reactionLabels[reaction]}: ${reactors.length}`}
        onPointerEnter={e => { if (e.pointerType === "mouse") setOpen(true); }}
        onPointerLeave={e => { clearTimer(); if (e.pointerType === "mouse") setOpen(false); }}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        onPointerDown={e => { held.current = false; if (e.pointerType !== "mouse") { clearTimer(); timer.current = setTimeout(() => { held.current = true; setOpen(true); }, 500); } }}
        onPointerUp={clearTimer} onPointerCancel={() => { clearTimer(); held.current = false; }}
        onContextMenu={e => e.preventDefault()}
        onClick={() => { if (held.current) { held.current = false; return; } setOpen(false); onToggle(); }}>
        <img src={communityIcons[reaction]} alt="" className="h-5 w-5 object-contain" />{reactors.length}
      </Button>
    </PopoverAnchor>
    <PopoverContent role="tooltip" side="top" sideOffset={6} collisionPadding={8} className="pointer-events-none w-max max-w-[calc(100vw-16px)] rounded-[10px] border border-border bg-popover px-3 py-2 text-[12.5px] text-popover-foreground shadow-soft [overflow-wrap:anywhere]" onOpenAutoFocus={e => e.preventDefault()} onCloseAutoFocus={e => e.preventDefault()}>{details}</PopoverContent>
  </Popover>;
}