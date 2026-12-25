import { capabilities, LensId, lenses, metrics, profile, projects, socials, stackTicker, Tag } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";
import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Bot, Download, Globe, LayoutDashboard, MonitorSmartphone, Newspaper, Server } from "lucide-react";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { DashboardScreen, GiftScreen, TerminalScreen } from "./Screens";

const SCREENS: { id: LensId; Screen: () => JSX.Element }[] = [
  { id: "payments", Screen: GiftScreen },
  { id: "fullstack", Screen: DashboardScreen },
  { id: "ai", Screen: TerminalScreen },
];

/** Three screens in space. The one that matches the lens comes to the front. */
function Stage({ lens, onPick }: { lens: LensId; onPick: (id: LensId) => void }) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1100);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 90, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 90, damping: 18 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const move = (e: PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const front = SCREENS.findIndex((s) => s.id === lens);
  const scale = Math.min(1, width / 620);
  const spread = Math.min(440, width * 0.37);

  return (
    <div ref={box} onPointerMove={move} onPointerLeave={() => { px.set(0); py.set(0); }} className="relative mt-4 h-[260px] sm:mt-6 sm:h-[420px]" style={{ perspective: 1400 }} aria-hidden>
      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {SCREENS.map(({ id, Screen }, i) => {
          // -1 sits to the left, 0 in front, 1 to the right.
          const slot = ((i - front + 4) % 3) - 1;
          return (
            <div key={id} className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ zIndex: slot === 0 ? 3 : 1 }}>
              <motion.div
                onClick={() => onPick(id)}
                className="pointer-events-auto shrink-0 cursor-pointer"
                initial={reduced ? false : { opacity: 0, y: 80 }}
                animate={{ opacity: slot === 0 ? 1 : 0.85, y: 0, x: slot * spread, scale: scale * (slot === 0 ? 1.04 : 0.74), rotateY: slot * -24 }}
                transition={{ type: "spring", stiffness: 120, damping: 19 }}
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 + i, ease: "easeInOut" }}>
                  <Screen />
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const [lensId, setLensId] = useState<LensId>("fullstack");
  const lens = lenses.find((l) => l.id === lensId)!;
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section aria-label="Introduction" className="relative isolate overflow-hidden pb-14 pt-8 sm:pt-10">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="aurora -left-40 -top-40 h-[34rem] w-[34rem] bg-primary/35" />
        <div className="aurora -right-40 top-24 h-[28rem] w-[28rem] bg-signal/25 [animation-delay:-6s]" />
        <div className="aurora bottom-0 left-1/3 h-[24rem] w-[24rem] bg-[#22c3b5]/20 [animation-delay:-12s]" />
        <div className="blueprint absolute inset-0 [mask-image:linear-gradient(#000,transparent_75%)]" />
      </div>

      <div className="container text-center">
        <motion.p {...rise(0)} className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/70 px-4 py-2 text-sm font-medium backdrop-blur">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          {profile.availability}
        </motion.p>
        <motion.p {...rise(0.08)} className="mt-4 text-muted-foreground">
          {profile.name}, {profile.title} at {profile.company}
        </motion.p>

        <motion.div {...rise(0.16)} aria-live="polite" className="mx-auto my-2 flex min-h-[11.5rem] max-w-4xl items-center justify-center sm:min-h-[9.5rem]">
          <AnimatePresence mode="wait">
            <motion.h1 key={lens.id} initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -30, filter: "blur(12px)" }} transition={{ duration: 0.3 }} className="headline text-[2.4rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              {lens.headline}
            </motion.h1>
          </AnimatePresence>
        </motion.div>

        <motion.div {...rise(0.24)} role="group" aria-label="Show my work as" className="inline-flex flex-wrap justify-center gap-1 rounded-3xl border border-hairline bg-surface/70 p-1 backdrop-blur">
          {lenses.map((l) => (
            <button key={l.id} onClick={() => setLensId(l.id)} aria-pressed={l.id === lensId} className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition-colors", l.id === lensId ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
              {l.id === lensId && <motion.span layoutId="lens" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{l.label}</span>
            </button>
          ))}
        </motion.div>

        <motion.p {...rise(0.3)} className="mx-auto mt-4 min-h-[5.25rem] max-w-2xl text-muted-foreground sm:min-h-[3rem]">{lens.pitch}</motion.p>

        <motion.div {...rise(0.36)} className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="btn-primary shadow-lg shadow-primary/40">Book a call</a>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Download className="h-4 w-4" /> Download CV
          </a>
          <span className="flex gap-5 sm:ml-3">
            {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">{s.label}</a>)}
          </span>
        </motion.div>
      </div>

      <div className="container">
        <Stage lens={lensId} onPick={setLensId} />

        {/* The path a request takes, for the chosen lens. */}
        <ol key={lens.id} className="mt-8 flex flex-wrap items-center justify-center gap-y-3">
          {lens.nodes.map((node, i) => (
            <li key={node.name} className="flex items-center">
              {i > 0 && (
                <span aria-hidden className="relative mx-1 hidden h-px w-6 bg-input sm:block lg:w-10">
                  <motion.span className="packet absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-signal shadow-[0_0_10px_2px_hsl(var(--signal))]" animate={{ left: ["0%", "85%"], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.45, repeatDelay: 2 }} />
                </span>
              )}
              <motion.span title={node.note} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }} className="mx-1 rounded-full border border-hairline bg-surface/80 px-4 py-2 text-sm font-semibold sm:mx-0">
                {node.name}
              </motion.span>
            </li>
          ))}
        </ol>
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

const LOOK = [
  { Icon: Globe, hue: 255 },
  { Icon: MonitorSmartphone, hue: 345 },
  { Icon: LayoutDashboard, hue: 205 },
  { Icon: Newspaper, hue: 32 },
  { Icon: Server, hue: 168 },
  { Icon: Bot, hue: 300 },
];

export function Proof({ onPick }: { onPick: (tag: Tag) => void }) {
  return (
    <div>
      {/* Each row is drawn twice so the loop has no seam. */}
      <div className="-rotate-1 space-y-3 border-y border-hairline bg-surface py-5">
        {[
          projects.map((p) => ({ key: p.slug, name: p.title, note: p.period })),
          stackTicker.map((t) => ({ key: t, name: t, note: "" })),
        ].map((row, r) => (
          <div key={r} className="overflow-hidden">
            <div className={cn("flex w-max hover:[animation-play-state:paused]", r ? "animate-marquee-back" : "animate-marquee")}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy > 0} className="flex">
                  {row.map((t) => (
                    <li key={t.key} className={cn("flex items-baseline gap-3 whitespace-nowrap pr-7 font-display text-2xl font-extrabold", r ? "text-muted-foreground/60" : "text-foreground")}>
                      {t.name}
                      {t.note && <span className="font-sans text-sm font-medium text-muted-foreground">{t.note}</span>}
                      <span className="ml-4 h-2 w-2 rotate-45 self-center bg-signal" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <dl className="container grid grid-cols-2 gap-4 pt-16 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} onPointerMove={spotlight} className="spotlight panel flex flex-col-reverse justify-end p-5 sm:p-7">
            <dt className="mt-2 text-[15px] text-muted-foreground">{m.label}</dt>
            <dd className="numeral font-display text-4xl font-extrabold tabular-nums sm:text-6xl">
              {m.prefix}<CountUp value={m.value} decimals={m.decimals} />{m.suffix}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="container grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => {
          const { Icon, hue } = LOOK[i];
          const count = projects.filter((p) => p.tags.includes(c.tag)).length;
          return (
            <li key={c.title}>
              <a href="#all-projects" onClick={() => onPick(c.tag)} onPointerMove={spotlight} style={{ "--hue": hue } as React.CSSProperties} className="spotlight panel group flex h-full flex-col p-6 transition-transform hover:-translate-y-1">
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `hsl(${hue} 80% 60% / 0.18)`, color: `hsl(${hue} 85% 62%)` }}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-4 font-display text-xl font-bold">{c.title}</span>
                <span className="mt-1 text-[15px] text-muted-foreground">{c.text}</span>
                <span className="mt-4 text-sm font-semibold text-primary">See {count} projects</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
