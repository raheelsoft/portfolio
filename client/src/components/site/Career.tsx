import { experience, markets, profile, skillGroups, specialties, steps } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, Section } from "./Reveal";

const facts = [
  ["Roles", "Senior or lead: back end, full-stack, AI engineering"],
  ["Notice", `${profile.notice}`],
  ["Hours", profile.hours],
];

/** Loud on purpose: the first thing a hiring team needs to know. */
export function OpenTo() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-signal py-14 text-[#101c33] sm:py-20">
      <div className="container">
        <Reveal>
          <h2 id="services-title" className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Open to <span className="whitespace-nowrap">full-time</span> remote roles
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-[#101c33] p-6 text-white">
                <dt className="text-sm font-semibold text-signal">{k}</dt>
                <dd className="mt-2 font-display text-xl font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#contact" className="btn bg-[#101c33] text-white hover:-translate-y-0.5">Talk about a role</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Download CV</a>
            <span className="font-medium">Selected projects welcome too.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <Section id="process" title="From first call to release">
      <ul className="flex flex-wrap gap-2" aria-label="Specialties">
        {specialties.map((s) => <li key={s}><a href="#contact" className="block rounded-md border border-hairline px-4 py-2 text-sm font-medium transition-colors hover:border-foreground">{s}</a></li>)}
      </ul>
      <p className="mb-12 mt-4 text-muted-foreground">Working with teams in {markets.join(", ")}.</p>

      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <motion.span className="absolute left-0 top-0 h-1 w-full origin-left rounded-full bg-foreground" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.35 }} />
            <Reveal delay={i * 0.35} className="pt-5">
              <span className="numeral font-display text-4xl font-semibold">{i + 1}</span>
              <h4 className="mt-1 text-xl font-bold">{s.title}</h4>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const PREVIEW = 2;

function Job({ job }: { job: (typeof experience)[number] }) {
  const [open, setOpen] = useState(false);
  const more = job.points.length - PREVIEW;
  return (
    <div onPointerMove={spotlight} className="spotlight panel p-6">
      <h3 className="text-2xl font-semibold">{job.role}</h3>
      <p className="font-medium numeral">{job.company}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-signal">
        {job.points.slice(0, PREVIEW).map((p) => <li key={p}>{p}</li>)}
        <AnimatePresence initial={false}>
          {open && job.points.slice(PREVIEW).map((p) => (
            <motion.li key={p} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{p}</motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {more > 0 && (
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="text-link mt-4 text-sm">
          {open ? "Show less" : `Show ${more} more`}
        </button>
      )}
    </div>
  );
}

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });

  return (
    <Section id="experience" title="Intern to Associate Architect" lede="Every role since 2019.">
      <ol ref={list} className="relative pl-8">
        <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-hairline" />
        <motion.span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 origin-top bg-signal" style={{ scaleY: scrollYProgress }} />
        {experience.map((job) => (
          <li key={job.role + job.period} className="relative grid gap-3 pb-8 last:pb-0 lg:grid-cols-[14rem_1fr] lg:gap-8">
            <span aria-hidden className="absolute -left-8 top-2 h-3 w-3 rotate-45 border-2 border-primary bg-background" />
            <p className="text-[15px] font-medium tabular-nums">
              {job.period}
              {job.period.includes("Present") && <span className="ml-3 rounded-full bg-success/15 px-2.5 py-1 text-xs text-success lg:ml-0 lg:mt-2 lg:table">Current</span>}
            </p>
            <Reveal><Job job={job} /></Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const CORE = ["TypeScript", "Node.js", "NestJS", "React", "Next.js", "React Native", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Stripe", "GitHub Actions"];

export function Stack() {
  const [all, setAll] = useState(false);
  return (
    <Section id="stack" title="The core stack" lede="Mostly one language, end to end.">
      <motion.ul className="flex flex-wrap gap-3" initial="from" whileInView="to" viewport={{ once: true }} transition={{ staggerChildren: 0.04 }}>
        {CORE.map((s) => (
          <motion.li key={s} variants={{ from: { opacity: 0, y: 20 }, to: { opacity: 1, y: 0 } }} whileHover={{ y: -4 }} className="rounded-md border border-input bg-surface px-5 py-3 font-display text-lg font-semibold">
            {s}
          </motion.li>
        ))}
      </motion.ul>
      <button onClick={() => setAll(!all)} aria-expanded={all} className="btn-outline mt-6">
        {all ? "Hide full stack" : `Show full stack (${skillGroups.length} categories)`}
      </button>
      <AnimatePresence initial={false}>
        {all && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <dl className="grid gap-4 pt-6 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => (
                <div key={g.name} className="panel p-5">
                  <dt className="font-display text-lg font-semibold">{g.name}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">{g.skills.map((s) => <span key={s} className="chip">{s}</span>)}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
