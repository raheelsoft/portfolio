import { Project, projects, Tag, TAGS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { spotlight } from "@/lib/spotlight";
import { Reveal, Section } from "./Reveal";
import { Devices, devicesBox, featuredScreens } from "./Screens";

/** The figure each featured project is known by, taken from its result. */
const HEADLINE: Record<string, [string, string]> = {
  "digital-gifting": ["$100K+", "in transactions processed"],
  "real-estate-crm": ["2", "property portals publishing from one system"],
  "hospital-operations": ["18 months", "to deliver three connected systems"],
  "ticket-to-release": ["5 stages", "from triage to release, each with its own agent"],
};

function Featured({ project, flip }: { project: Project; flip: boolean }) {
  const screens = featuredScreens[project.slug];
  const [figure, caption] = HEADLINE[project.slug];
  return (
    <Reveal>
      <article className={cn("grid items-center gap-8 lg:gap-14", flip ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]")}>
        <div aria-hidden className={cn("flex justify-center overflow-hidden rounded-xl bg-surface px-4 py-8", flip && "lg:order-last")}>
          <div className={devicesBox}>{screens && <Devices {...screens} />}</div>
        </div>
        <div>
          <p className="text-muted-foreground">{[project.domain, project.period].filter(Boolean).join(", ")}</p>
          <h3 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-lg text-muted-foreground">{project.summary} {project.work[0]}</p>
          <div className="mt-6 border-t border-hairline pt-5">
            <p className="numeral font-display text-4xl font-semibold sm:text-5xl">{figure}</p>
            <p className="mt-1 text-sm text-muted-foreground">{caption}</p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">{project.stack.slice(0, 5).map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link href={`/work/${project.slug}`} className="btn-accent">Read the case study<span className="sr-only">: {project.title}</span></Link>
            <a href="#contact" className="text-link !text-foreground">Ask me about it</a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} onPointerMove={spotlight} style={{ "--hue": p.hue } as React.CSSProperties} className="spotlight panel group flex h-full flex-col overflow-hidden">
      <span aria-hidden className="flex h-24 flex-wrap content-center items-center justify-center gap-1.5 px-4 transition-[height] duration-300 group-hover:h-28" style={{ background: `hsl(${p.hue} 55% 55% / 0.16)` }}>
        {p.flow.map((step) => <span key={step} className="rounded border border-hairline bg-surface px-2 py-1 text-xs font-semibold">{step}</span>)}
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm tabular-nums text-muted-foreground">{[p.domain, p.period].filter(Boolean).join(", ")}</span>
        <span className="mt-2 font-display text-xl font-semibold group-hover:text-primary">{p.title}</span>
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
  // Fewer cards on phones, where they stack into one long column.
  const [first] = useState(() => (window.matchMedia("(min-width: 640px)").matches ? FIRST : 3));
  const matches = matching(filter);
  const shown = all ? matches : matches.slice(0, first);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter} className={cn("rounded-md border px-4 py-1.5 text-sm font-medium transition-colors", f === filter ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary")}>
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
          {matches.length > first && (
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
    <>
      <div className="ink mt-16">
        <Section id="work" title="Selected work" lede="Systems I have built or led. The screens are illustrations, since client software stays private.">
          <div className="space-y-20 sm:space-y-28">
            {projects.filter((p) => p.featured).slice(0, 4).map((p, i) => <Featured key={p.slug} project={p} flip={i % 2 === 1} />)}
          </div>
        </Section>
      </div>
      <div className="container pt-20">
        <h2 id="all-projects" className="mb-8 scroll-mt-24 text-3xl font-semibold sm:text-[2.75rem]">All {projects.length} projects</h2>
        <Ledger filter={filter} setFilter={setFilter} />
      </div>
    </>
  );
}
