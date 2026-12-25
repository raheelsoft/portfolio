import { Project, projects, Tag, TAGS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { spotlight } from "@/lib/spotlight";
import { Reveal, Section } from "./Reveal";
import { featuredScreens } from "./Screens";

export const art = (hue: number) =>
  `radial-gradient(120% 90% at 15% 10%, hsl(${hue} 90% 66% / 0.95), transparent 60%), radial-gradient(100% 100% at 90% 90%, hsl(${hue + 50} 85% 52% / 0.9), transparent 65%), hsl(${hue - 20} 55% 26%)`;

/** Cards pin under the header and the next one slides over them. */
function Featured({ project, index }: { project: Project; index: number }) {
  const Screen = featuredScreens[project.slug];
  return (
    <article className="lg:sticky" style={{ top: `${5.5 + index * 1.25}rem` }}>
      <Reveal>
        <div className="grid overflow-hidden rounded-3xl border border-hairline bg-surface shadow-[0_-12px_40px_-12px_rgb(0_0_0/0.35)] lg:h-[31rem] lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-sm font-medium" style={{ color: `hsl(${project.hue} 75% 58%)` }}>{project.domain}, {project.period}</p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{project.title}</h3>
            <p className="mt-3 text-lg text-muted-foreground">{project.summary}</p>
            <p className="mt-4 border-l-4 pl-4 text-[15px]" style={{ borderColor: `hsl(${project.hue} 80% 60%)` }}>{project.result ?? project.work[0]}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.slice(0, 5).map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
            <Link href={`/work/${project.slug}`} className="btn-primary mt-6 self-start">
              Read the case study<span className="sr-only">: {project.title}</span>
            </Link>
          </div>
          <div aria-hidden className="relative flex h-80 items-center justify-center overflow-hidden lg:h-auto" style={{ background: art(project.hue) }}>
            <div className="shrink-0 scale-[0.68] sm:scale-90 lg:scale-100">{Screen && <Screen />}</div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} onPointerMove={spotlight} style={{ "--hue": p.hue } as React.CSSProperties} className="spotlight panel group flex h-full flex-col overflow-hidden">
      <span aria-hidden className="block h-24 transition-[height] duration-300 group-hover:h-28" style={{ background: art(p.hue) }} />
      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm tabular-nums text-muted-foreground">{p.domain}, {p.period}</span>
        <span className="mt-2 font-display text-xl font-bold group-hover:text-primary">{p.title}</span>
        {p.role && <span className="text-sm font-medium">{p.role}</span>}
        <span className="mt-2 text-[15px] text-muted-foreground">{p.summary}</span>
        {p.result && <span className="mt-4 rounded-lg bg-accent px-3 py-2 text-sm">{p.result}</span>}
        <span className="mt-auto flex flex-wrap gap-2 pt-5">{p.stack.slice(0, 3).map((s) => <span key={s} className="chip">{s}</span>)}</span>
      </span>
    </Link>
  );
}

export type Filter = "All" | "Featured" | Tag;
const FILTERS: Filter[] = ["All", "Featured", ...TAGS];
const FIRST = 6;

const matching = (filter: Filter) =>
  projects.filter((p) => (filter === "All" ? true : filter === "Featured" ? p.featured : p.tags.includes(filter)));

export function Ledger({ filter, setFilter, expanded = false }: { filter: Filter; setFilter: (f: Filter) => void; expanded?: boolean }) {
  const [all, setAll] = useState(expanded);
  const matches = matching(filter);
  const shown = all ? matches : matches.slice(0, FIRST);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter} className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition-colors", f === filter ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary")}>
            {f} <span className="opacity-60">{matching(f).length}</span>
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.li layout key={p.slug} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -6 }}>
              <ProjectCard p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {!expanded && (
        <div className="mt-6 flex flex-wrap items-center gap-6">
          {matches.length > FIRST && (
            <button onClick={() => setAll((v) => !v)} className="btn-outline" aria-expanded={all}>
              {all ? "Show fewer" : `Show all ${matches.length} projects`}
            </button>
          )}
          <Link href="/work" className="text-link">Browse all case studies</Link>
        </div>
      )}
    </>
  );
}

export default function Work({ filter, setFilter }: { filter: Filter; setFilter: (f: Filter) => void }) {
  return (
    <Section id="work" title="Selected work" lede="Systems I have built or led.">
      <div className="space-y-8">
        {projects.filter((p) => p.featured).slice(0, 4).map((p, i) => <Featured key={p.slug} project={p} index={i} />)}
      </div>
      <h3 id="all-projects" className="mb-5 mt-20 scroll-mt-24 text-2xl font-extrabold tracking-tight sm:text-4xl">All {projects.length} projects</h3>
      <Ledger filter={filter} setFilter={setFilter} />
    </Section>
  );
}
