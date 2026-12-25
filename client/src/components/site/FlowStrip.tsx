import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** A project's stages, lit one after another while the strip is on screen. */
export default function FlowStrip({ steps, className }: { steps: string[]; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const visible = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % steps.length), 900);
    return () => clearInterval(timer);
  }, [visible, reduced, steps.length]);

  return (
    <ol ref={ref} aria-label="How work moves through it" className={cn("flex flex-col gap-0", className)}>
      {steps.map((step, i) => (
        <li key={step} className="flex flex-col items-stretch">
          {i > 0 && (
            <span className="relative mx-auto h-5 w-0.5 bg-input">
              {!reduced && active === i && (
                <motion.span
                  className="packet absolute -left-[3px] h-2 w-2 rounded-full bg-signal"
                  initial={{ top: 0 }}
                  animate={{ top: 12 }}
                  transition={{ duration: 0.35 }}
                />
              )}
            </span>
          )}
          <span
            className={cn(
              "rounded-lg border px-4 py-2.5 text-center font-display font-bold transition-colors duration-300",
              !reduced && active === i
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-surface text-foreground",
            )}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
