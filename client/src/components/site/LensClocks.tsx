import { LensId, lenses } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { motion, MotionValue, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const SECONDS = 6;

/** Counts each view's time and moves to the next one when its clock is full. */
export function useLensTimer() {
  const [lensId, setLensId] = useState<LensId>(lenses[0].id);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const playing = !paused && !reduced;
  const progress = useMotionValue(0);

  const show = (id: LensId) => {
    progress.set(0);
    setLensId(id);
  };

  useAnimationFrame((_, delta) => {
    if (!playing) return;
    // Capped so a background tab does not jump ahead when it wakes.
    const next = progress.get() + Math.min(delta, 100) / (SECONDS * 1000);
    if (next < 1) return progress.set(next);
    show(lenses[(lenses.findIndex((l) => l.id === lensId) + 1) % lenses.length].id);
  });

  return { lensId, show, progress, playing, togglePause: () => setPaused((p) => !p), canPlay: !reduced };
}

export default function LensClocks({ lensId, show, progress, playing, togglePause, canPlay }: ReturnType<typeof useLensTimer>) {
  return (
    <div className="relative mb-6 flex items-start gap-2 sm:gap-4">
      {lenses.map((l) => (
        <button key={l.id} onClick={() => show(l.id)} aria-pressed={l.id === lensId} className="group flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
          <Clock progress={l.id === lensId ? progress : undefined} still={!canPlay} />
          <span className={cn("text-[13px] font-semibold leading-tight transition-colors", l.id === lensId ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{l.label}</span>
        </button>
      ))}
      {canPlay && (
        <button onClick={togglePause} aria-label={playing ? "Pause the rotation" : "Resume the rotation"} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-input hover:border-signal">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}

/** A clock face whose rim and hand run while its view is on screen. */
function Clock({ progress, still }: { progress?: MotionValue<number>; still: boolean }) {
  const idle = useMotionValue(0);
  const value = progress ?? idle;
  const hand = useMotionValue(0);
  useAnimationFrame(() => hand.set(value.get() * 360));

  return (
    <svg viewBox="0 0 44 44" aria-hidden className="h-11 w-11 shrink-0">
      <circle cx="22" cy="22" r="19" fill="none" strokeWidth="3" className="stroke-input" />
      {progress && (
        <motion.circle cx="22" cy="22" r="19" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-signal" transform="rotate(-90 22 22)" style={{ pathLength: still ? 1 : value }} />
      )}
      <motion.line x1="22" y1="22" x2="22" y2="9" strokeWidth="2.5" strokeLinecap="round" className={progress ? "stroke-signal" : "stroke-input"} style={{ rotate: hand, originX: "22px", originY: "22px", transformBox: "view-box" }} />
      <circle cx="22" cy="22" r="2.5" className={progress ? "fill-signal" : "fill-input"} />
    </svg>
  );
}
