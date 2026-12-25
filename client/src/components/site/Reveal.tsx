import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, lede, children }: { id: string; title: string; lede?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-24">
      <div className="container">
        <Reveal className="mb-10 max-w-2xl">
          <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight sm:text-[2.75rem] sm:leading-[1.05]">
            {title}
          </h2>
          {lede && <p className="mt-3 text-lg text-muted-foreground">{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
