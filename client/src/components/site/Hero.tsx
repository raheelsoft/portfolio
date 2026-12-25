import { capabilities, LensId, lenses, metrics, profile, projects, socials, Tag } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, CreditCard, Download, Layers, MousePointerClick } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DashboardScreen, Devices, GiftScreen, PipelineScreen } from "./Screens";

const SHOWN: Record<LensId, { main: () => JSX.Element; phone?: () => JSX.Element }> = {
  fullstack: { main: DashboardScreen, phone: GiftScreen },
  payments: { main: DashboardScreen, phone: GiftScreen },
  ai: { main: PipelineScreen },
};

const LENS_ICON = { fullstack: Layers, payments: CreditCard, ai: Bot };

export function Hero() {
  const [lensId, setLensId] = useState<LensId>("fullstack");
  const lens = lenses.find((l) => l.id === lensId)!;
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section aria-label="Introduction" className="py-10 sm:py-16">
      <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <motion.p {...rise(0)} className="flex items-center gap-3 text-muted-foreground">
            <span aria-hidden className="h-px w-10 bg-signal" />
            {profile.name}, {profile.title}
          </motion.p>
          <motion.div {...rise(0.08)} aria-live="polite" className="flex min-h-[10rem] items-center sm:min-h-[13rem]">
            <AnimatePresence mode="wait">
              <motion.h1 key={lens.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.25 }} className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl">
                {lens.headline}
              </motion.h1>
            </AnimatePresence>
          </motion.div>
          <motion.p {...rise(0.16)} className="min-h-[6rem] max-w-xl border-t border-hairline pt-5 text-lg text-muted-foreground">{lens.pitch}</motion.p>

          <motion.div {...rise(0.22)} className="mt-6 flex flex-wrap items-center gap-6">
            <a href="#contact" className="btn-accent">Book a call</a>
            <a href="#work" className="text-link !text-foreground">See the work</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link !text-foreground">
              <Download className="mr-2 inline h-4 w-4" />Download CV
            </a>
          </motion.div>
          <ul className="mt-6 flex gap-5 text-sm">
            {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">{s.label}</a></li>)}
          </ul>
        </div>

        <motion.div {...rise(0.2)} className="ink relative overflow-hidden rounded-2xl p-5 sm:p-8">
          <div aria-hidden className="blueprint absolute inset-0" />
          <p id="lens-label" className="relative mb-2 flex items-center gap-2 font-display text-lg font-semibold">
            <MousePointerClick aria-hidden className="h-5 w-5 text-signal" />
            Pick what you are hiring for
          </p>
          <div role="tablist" aria-labelledby="lens-label" className="relative mb-6 grid grid-cols-3 gap-2">
            {lenses.map((l) => {
              const on = l.id === lensId;
              const Icon = LENS_ICON[l.id];
              return (
                <button key={l.id} role="tab" aria-selected={on} onClick={() => setLensId(l.id)} className={cn("flex flex-col items-center justify-start gap-2 rounded-lg border-2 px-2 py-3 text-center text-[13px] font-semibold leading-tight transition-[transform,background-color,border-color] sm:text-sm", on ? "border-signal bg-signal text-[#101c33] shadow-lg" : "border-input bg-surface text-foreground hover:-translate-y-0.5 hover:border-signal")}>
                  <Icon aria-hidden className="h-5 w-5" />
                  {l.label}
                </button>
              );
            })}
          </div>
          <div aria-hidden className="relative flex justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div key={lensId} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="h-[160px] w-[246px] [&>div]:origin-top-left [&>div]:scale-[0.41] min-[380px]:h-[180px] min-[380px]:w-[280px] min-[380px]:[&>div]:scale-[0.46] sm:h-[312px] sm:w-[480px] sm:[&>div]:scale-[0.8] lg:h-[250px] lg:w-[384px] lg:[&>div]:scale-[0.64] xl:h-[312px] xl:w-[480px] xl:[&>div]:scale-[0.8]">
                <Devices {...SHOWN[lensId]} />
              </motion.div>
            </AnimatePresence>
          </div>
          <ol key={lens.id} aria-label="Path of a request" className="relative mt-5 flex flex-wrap items-center gap-y-2 border-t border-hairline pt-4 text-sm">
            {lens.nodes.map((node, i) => (
              <motion.li key={node.name} title={node.note} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.12 }} className="flex items-center">
                {node.name}
                {i < lens.nodes.length - 1 && <span aria-hidden className="mx-2 h-px w-4 bg-signal" />}
              </motion.li>
            ))}
          </ol>
        </motion.div>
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

export function Proof({ onPick }: { onPick: (tag: Tag) => void }) {
  return (
    <div>
      {/* Drawn twice so the loop has no seam. */}
      <div className="overflow-hidden border-y border-hairline bg-muted py-4">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex">
              {projects.map((p) => (
                <li key={p.slug} className="flex items-baseline gap-3 whitespace-nowrap pr-8 font-display text-lg font-semibold">
                  {p.title}
                  <span className="font-sans text-sm font-normal text-muted-foreground">{p.period}</span>
                  <span className="ml-5 h-1.5 w-1.5 self-center rounded-full bg-signal" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <dl className="container grid grid-cols-2 gap-x-8 gap-y-10 pt-16 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-end border-t-2 border-foreground pt-4">
            <dt className="mt-1 text-muted-foreground">{m.label}</dt>
            <dd className="font-display text-4xl font-semibold tabular-nums sm:text-5xl">
              {m.prefix}<CountUp value={m.value} decimals={m.decimals} />{m.suffix}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="container grid gap-x-8 pt-14 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c) => (
          <li key={c.title} className="border-t border-hairline">
            <a href="#all-projects" onClick={() => onPick(c.tag)} className="group flex h-full flex-col py-5">
              <span className="font-display text-xl font-semibold">{c.title}</span>
              <span className="mt-1 text-muted-foreground">{c.text}</span>
              <span className="text-link mt-3 self-start text-sm">See {projects.filter((p) => p.tags.includes(c.tag)).length} projects</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
