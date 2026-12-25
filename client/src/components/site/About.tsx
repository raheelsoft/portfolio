import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { certification, education, faqs, profile, proof, socials, writing } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Download } from "lucide-react";
import { useState } from "react";
import { Reveal, Section } from "./Reveal";

export function ProofBand() {
  return (
    <div className="dark bg-[#0c0916] text-foreground">
      <Section id="proof" title="Delivery, measured" lede="Outcomes from the work.">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {proof.map((p, i) => (
            <div key={p.title} onPointerMove={spotlight} className="spotlight bg-surface p-8">
              <Reveal delay={i * 0.07}>
                <dt className="sr-only">{p.title}</dt>
                <dd>
                  <span className="numeral block font-display text-5xl font-extrabold sm:text-6xl">{p.figure}</span>
                  <span className="mt-4 block font-display text-xl font-bold">{p.title}</span>
                  <span className="mt-2 block text-[15px] text-muted-foreground">{p.text}</span>
                </dd>
              </Reveal>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}

const links = [
  { tag: "Credly", title: certification.title, text: `Verified badge, ${certification.date}.`, href: certification.href },
  { tag: "GitHub", title: "Code on GitHub", text: "Public repositories, including a microservices demo and server-sent events.", href: socials[0].href },
  { tag: "Medium", title: "Technical writing", text: "Articles on API security, Kafka and Git automation.", href: socials[2].href },
];

const get = [
  "7+ years building software, from Android to cloud architecture",
  "Fintech, healthcare, procurement and real estate domain experience",
  "Someone who designs the system and also writes it",
  "Mentoring and code review that raise the rest of the team",
];

function IdCard() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  const rows = [["Role", profile.title], ["Company", profile.company], ["Based in", "Lahore, UTC+5"], ["Notice", profile.notice]];
  return (
    <motion.div whileHover={{ rotate: 0, y: -6 }} initial={{ rotate: 2.5 }} className="panel mx-auto w-full max-w-sm overflow-hidden shadow-2xl shadow-primary/20">
      {profile.photo ? (
        <img src={profile.photo} alt={profile.name} className="aspect-square w-full object-cover" />
      ) : (
        <div aria-hidden className="grid aspect-[4/3] place-items-center font-display text-8xl font-extrabold text-white" style={{ background: "radial-gradient(circle at 20% 20%, #8f70ff, transparent 60%), radial-gradient(circle at 85% 85%, #ff6b57, transparent 60%), #241a52" }}>{initials}</div>
      )}
      <div className="p-5">
        <p className="font-display text-2xl font-extrabold">{profile.name}</p>
        <dl className="mt-3 divide-y divide-hairline text-[15px]">
          {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}
        </dl>
      </div>
    </motion.div>
  );
}

export function About() {
  const [more, setMore] = useState(false);
  return (
    <>
      <Section id="verified" title="Proof you can check">
        <ul className="grid gap-4 md:grid-cols-3">
          {links.map((l, i) => (
            <li key={l.tag}>
              <Reveal delay={i * 0.08} className="h-full">
                <a href={l.href} target="_blank" rel="noopener noreferrer" onPointerMove={spotlight} className="spotlight panel group flex h-full flex-col p-7">
                  <span className="flex items-center justify-between">
                    <span className="chip">{l.tag}</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-8 flex items-start gap-2 font-display text-2xl font-extrabold">
                    {i === 0 && <BadgeCheck className="mt-1 h-6 w-6 shrink-0 text-success" />}{l.title}
                  </span>
                  <span className="mt-2 text-muted-foreground">{l.text}</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" title="The engineer behind the work">
        <div className="grid items-start gap-10 lg:grid-cols-[22rem_1fr_1fr]">
          <Reveal><IdCard /></Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-lg">
              <p>I am a senior full-stack engineer and technical lead. I build payment, real-time and AI-enabled systems, mostly in TypeScript.</p>
              {more && (
                <>
                  <p className="text-muted-foreground">I started on Android in 2019, moved through React into full-stack work at Pikes Soft, and have led cross-functional teams since 2022.</p>
                  <p className="text-muted-foreground">Today I own architecture and technical direction there: service design, AWS infrastructure, delivery pipelines and security.</p>
                </>
              )}
            </div>
            <button onClick={() => setMore(!more)} aria-expanded={more} className="btn-outline mt-5">{more ? "Read less" : "Read more"}</button>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="panel bg-accent p-6">
              <h3 className="text-xl font-bold">What you get</h3>
              <ol className="mt-3 divide-y divide-hairline">
                {get.map((g, i) => <li key={g} className="flex gap-4 py-3"><span className="numeral font-display font-extrabold">{i + 1}</span>{g}</li>)}
              </ol>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full"><Download className="h-4 w-4" /> Download CV</a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

export function Background() {
  const medium = socials[2].href;
  return (
    <>
      <Section id="writing" title="Education and writing">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree} className="panel p-6">
                  <p className="font-display text-xl font-bold">{e.degree}</p>
                  <p className="text-muted-foreground">{e.school}, {e.period}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="divide-y divide-hairline">
              {writing.map((title) => (
                <li key={title}>
                  <a href={medium} target="_blank" rel="noopener noreferrer" className="block py-4 font-medium transition-[padding,color] hover:pl-3 hover:text-primary">{title}</a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <section id="faq" aria-labelledby="faq-title" className="py-16 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 id="faq-title" className="text-3xl font-extrabold tracking-tight sm:text-5xl">Answers before you ask</h2>
            <p className="mt-3 text-lg text-muted-foreground">What hiring teams and founders raise on a first call.</p>
          </div>
          <Accordion type="single" collapsible defaultValue={faqs[0].q} className="space-y-3">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="rounded-2xl border border-hairline bg-surface px-5 data-[state=open]:border-primary data-[state=open]:bg-accent">
                <AccordionTrigger className="text-left font-display text-lg font-bold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
