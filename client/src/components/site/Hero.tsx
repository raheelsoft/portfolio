import { LensId, lenses, metrics, profile, socials, stackTicker, focus } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SystemDiagram from "./SystemDiagram";

export function Hero() {
  const [lensId, setLensId] = useState<LensId>("fullstack");
  const lens = lenses.find((l) => l.id === lensId)!;
  const reduced = useReducedMotion();

  return (
    <section aria-label="Introduction" className="pb-14 pt-10 sm:pt-16">
      <div className="container grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <motion.div initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="flex items-center gap-2.5 text-[15px] font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            {profile.availability}
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            {profile.title} at {profile.company}, {profile.location}
          </p>

          <div role="group" aria-label="Show my work as" className="mt-5 inline-flex flex-wrap gap-1 rounded-3xl border border-hairline bg-surface p-1">
            {lenses.map((l) => (
              <button key={l.id} onClick={() => setLensId(l.id)} aria-pressed={l.id === lensId} className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition-colors", l.id === lensId ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                {l.id === lensId && <motion.span layoutId="lens" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </button>
            ))}
          </div>

          <div aria-live="polite" className="min-h-[17rem] sm:min-h-[17rem]">
            <AnimatePresence mode="wait">
              <motion.div key={lens.id} initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -14 }} transition={{ duration: 0.25 }}>
                <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl">{lens.headline}</h1>
                <p className="mt-5 max-w-xl text-lg text-muted-foreground">{lens.pitch}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">Book a call</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
          <ul className="mt-6 flex gap-5">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">{s.label}</a></li>
            ))}
          </ul>
        </motion.div>

        <SystemDiagram lens={lens} />
      </div>
    </section>
  );
}

function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals); },
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

export function Proof() {
  return (
    <div className="border-y border-hairline bg-surface">
      <dl className="container grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-[15px] text-muted-foreground">{m.label}</dt>
            <dd className="font-display text-4xl font-extrabold tabular-nums sm:text-5xl">
              {m.prefix}<CountUp value={m.value} decimals={m.decimals} />{m.suffix}
            </dd>
          </div>
        ))}
      </dl>

      {/* The list is drawn twice so the loop has no seam. */}
      <div className="overflow-hidden border-t border-hairline py-3" aria-label="Technologies I use">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex">
              {stackTicker.map((t) => (
                <li key={t} className="flex items-center gap-8 pr-8 font-display text-lg font-medium text-muted-foreground">
                  {t}<span className="h-1.5 w-1.5 rounded-full bg-signal" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <ul className="container grid gap-6 border-t border-hairline py-8 sm:grid-cols-2 lg:grid-cols-4">
        {focus.map((f) => (
          <li key={f.title}>
            <h2 className="text-lg font-bold">{f.title}</h2>
            <p className="mt-1 text-[15px] text-muted-foreground">{f.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
