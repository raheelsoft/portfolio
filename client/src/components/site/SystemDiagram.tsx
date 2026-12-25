import { Lens } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

// Box centres inside a 440 x 440 drawing: a request snakes from top left to bottom.
const AT = [
  [110, 46], [330, 46], [330, 186], [110, 186], [110, 326], [330, 326],
] as const;
const ROUTE = "M110 46 H330 V186 H110 V326 H330";

/** The hero's live diagram. Pick a box to read what happens there. */
export default function SystemDiagram({ lens }: { lens: Lens }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => setPicked(false), [lens.id]);

  // Walk the stages on their own until the visitor takes over.
  useEffect(() => {
    if (picked || reduced) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % AT.length), 1600);
    return () => clearInterval(timer);
  }, [picked, reduced]);

  return (
    <figure className="panel blueprint overflow-hidden p-4 sm:p-6">
      <svg viewBox="0 0 440 372" className="w-full" role="group" aria-label={`${lens.label} system diagram`}>
        <motion.path
          d={ROUTE}
          fill="none"
          className="stroke-primary"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 1.6, ease: "easeInOut", delay: 0.2 }}
        />
        {[0, 1, 2].map((i) => (
          <circle key={i} r={6} className="packet fill-signal">
            <animateMotion dur="6s" begin={`${1.8 + i * 2}s`} repeatCount="indefinite" path={ROUTE} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.02;0.98;1" dur="6s" begin={`${1.8 + i * 2}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {lens.nodes.map((node, i) => {
          const [x, y] = AT[i];
          const on = i === active;
          const select = () => {
            setActive(i);
            setPicked(true);
          };
          return (
            <motion.g
              key={i}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${node.name}. ${node.note}`}
              className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[4px]"
              onClick={select}
              onMouseEnter={select}
              onFocus={select}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select())}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reduced ? 0 : 0.2 + i * 0.22, type: "spring", stiffness: 260, damping: 20 }}
            >
              <rect
                x={x - 84} y={y - 32} width={168} height={64} rx={14}
                className={cn("transition-colors duration-300", on ? "fill-primary stroke-primary" : "fill-surface stroke-input")}
                strokeWidth={1.5}
              />
              <AnimatePresence mode="wait">
                <motion.text
                  key={node.name}
                  x={x} y={y + 6}
                  textAnchor="middle"
                  className={cn("font-display text-[17px] font-bold", on ? "fill-primary-foreground" : "fill-foreground")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {node.name}
                </motion.text>
              </AnimatePresence>
            </motion.g>
          );
        })}
      </svg>
      <figcaption className="mt-3 min-h-[3.25rem] border-t border-hairline pt-3 text-[15px] text-muted-foreground">
        <strong className="font-semibold text-foreground">{lens.nodes[active].name}.</strong>{" "}
        {lens.nodes[active].note}
      </figcaption>
    </figure>
  );
}
