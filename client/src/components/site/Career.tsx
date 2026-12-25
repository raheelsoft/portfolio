import { experience, services, skillGroups, steps } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal, Section } from "./Reveal";

export function Services() {
  return (
    <Section id="services" title="What I can take on" lede="As a hire or on a defined piece of work.">
      <ul className="border-t border-hairline">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.04}>
              <a href="#contact" className="group grid gap-1 border-b border-hairline py-6 transition-[padding,background-color] duration-300 hover:bg-surface hover:px-5 md:grid-cols-2 md:gap-8">
                <span className="font-display text-2xl font-bold group-hover:text-primary">{s.title}</span>
                <span className="text-muted-foreground">{s.text}</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="mb-6 mt-20 text-2xl font-extrabold tracking-tight">How a piece of work runs</h3>
      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <motion.span className="absolute left-0 top-0 h-1 w-full origin-left rounded-full bg-primary" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.35 }} />
            <Reveal delay={i * 0.35} className="pt-5">
              <span className="font-display text-sm font-bold text-primary">Step {i + 1}</span>
              <h4 className="mt-1 text-xl font-bold">{s.title}</h4>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Expand({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Experience() {
  const [open, setOpen] = useState<number[]>([0]);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });

  return (
    <Section id="experience" title="Experience" lede="From intern to Associate Architect at Pikes Soft, after a year of Android work.">
      <ol ref={list} className="relative max-w-3xl pl-8">
        <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-hairline" />
        <motion.span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 origin-top bg-primary" style={{ scaleY: scrollYProgress }} />
        {experience.map((job, i) => {
          const isOpen = open.includes(i);
          return (
            <li key={job.role + job.period} className="relative pb-7 last:pb-0">
              <span aria-hidden className={cn("absolute -left-8 top-2 h-3 w-3 rounded-full border-2 border-primary", isOpen ? "bg-primary" : "bg-background")} />
              <button onClick={() => setOpen(isOpen ? open.filter((x) => x !== i) : [...open, i])} aria-expanded={isOpen} className="flex w-full items-start justify-between gap-4 text-left">
                <span>
                  <span className="block font-display text-xl font-bold">{job.role}</span>
                  <span className="block text-[15px] text-muted-foreground">{job.company}, {job.period}</span>
                </span>
                {isOpen ? <Minus className="mt-1 h-5 w-5 shrink-0" /> : <Plus className="mt-1 h-5 w-5 shrink-0" />}
              </button>
              <Expand open={isOpen}>
                <ul className="list-disc space-y-2 pl-5 pt-3 text-muted-foreground marker:text-primary">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Expand>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Stack() {
  const [group, setGroup] = useState(0);
  return (
    <Section id="stack" title="Stack" lede="Mostly one language, end to end.">
      <div className="grid gap-6 md:grid-cols-[18rem_1fr]">
        <div role="tablist" aria-label="Skill areas" className="flex flex-wrap gap-2 md:flex-col">
          {skillGroups.map((g, i) => (
            <button key={g.name} role="tab" aria-selected={i === group} onClick={() => setGroup(i)} className={cn("rounded-full border px-4 py-2 text-left text-[15px] font-medium transition-colors", i === group ? "border-primary bg-primary text-primary-foreground" : "border-hairline bg-surface hover:border-primary")}>
              {g.name}
            </button>
          ))}
        </div>
        <motion.ul key={group} role="tabpanel" className="panel blueprint flex flex-wrap content-start gap-3 p-6" initial="from" animate="to" transition={{ staggerChildren: 0.035 }}>
          {skillGroups[group].skills.map((s) => (
            <motion.li key={s} variants={{ from: { opacity: 0, scale: 0.8 }, to: { opacity: 1, scale: 1 } }} whileHover={{ y: -3 }} className="rounded-lg border border-input bg-surface px-4 py-2 font-display font-medium">
              {s}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}
