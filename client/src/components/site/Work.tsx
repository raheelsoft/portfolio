import { Project, projects, Tag } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import FlowStrip from "./FlowStrip";
import { Reveal, Section } from "./Reveal";

function Featured({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <Reveal>
      <article className="panel grid overflow-hidden md:grid-cols-[1.5fr_1fr]">
        <div className="p-6 sm:p-9">
          <p className="text-sm text-muted-foreground">{project.domain}, {project.period}</p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{project.title}</h3>
          <p className="mt-3 text-lg text-muted-foreground">{project.summary}</p>
          {project.role && <p className="mt-4 text-[15px]"><strong className="font-semibold">My role:</strong> {project.role}</p>}
          <p className="mt-3 rounded-lg bg-accent px-4 py-3 text-[15px]">{project.result ?? project.work[0]}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 6).map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
          <Link href={`/work/${project.slug}`} className="btn-outline mt-6">
            Read the case study<span className="sr-only">: {project.title}</span>
          </Link>
        </div>
        <div className={cn("blueprint flex items-center justify-center border-t border-hairline bg-surface-raised p-8 md:border-t-0", flip ? "md:order-first md:border-r" : "md:border-l")}>
          <FlowStrip steps={project.flow} className="w-44" />
        </div>
      </article>
    </Reveal>
  );
}

const FILTERS = ["All", "Featured", "Web", "Mobile", "AI", "DevOps"] as const;
const FIRST = 6;

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [all, setAll] = useState(false);
  const matches = projects.filter((p) =>
    filter === "All" ? true : filter === "Featured" ? p.featured : p.tags.includes(filter as Tag),
  );
  const shown = all ? matches : matches.slice(0, FIRST);

  return (
    <Section id="work" title="Selected work" lede="Systems I have built or led. Each one shows the path work takes through it.">
      <div className="space-y-8">
        {projects.filter((p) => p.featured).slice(0, 4).map((p, i) => <Featured key={p.slug} project={p} flip={i % 2 === 1} />)}
      </div>

      <h3 className="mb-5 mt-20 text-2xl font-extrabold tracking-tight">Every project</h3>
      <div role="group" aria-label="Filter projects" className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => { setFilter(f); setAll(false); }} aria-pressed={f === filter} className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition-colors", f === filter ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary")}>
            {f}
          </button>
        ))}
      </div>
      <motion.ul layout className="panel divide-y divide-hairline overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.li layout key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Link href={`/work/${p.slug}`} className="group grid gap-1 p-5 transition-colors hover:bg-accent sm:grid-cols-[1.2fr_1.6fr_auto] sm:items-baseline sm:gap-6">
                <span className="font-display text-lg font-bold group-hover:text-primary">{p.title}</span>
                <span className="text-[15px] text-muted-foreground">{p.summary}</span>
                <span className="text-sm tabular-nums text-muted-foreground sm:text-right">{p.period}</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {matches.length > FIRST && (
        <button onClick={() => setAll((v) => !v)} className="btn-outline mt-5" aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${matches.length} projects`}
        </button>
      )}
    </Section>
  );
}
