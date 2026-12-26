import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { certification, education, faqs, profile, proof, socials, writing } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Download } from "lucide-react";
import { useState } from "react";
import IdCard from "./IdCard";
import { Reveal, Section } from "./Reveal";

export function ProofBand() {
  return (
    <div className="ink">
      <Section id="proof" title="Delivery, measured" lede="Outcomes from the work.">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {proof.map((p, i) => (
            <div key={p.title} onPointerMove={spotlight} className="spotlight bg-surface p-8">
              <Reveal delay={i * 0.07}>
                <dt className="sr-only">{p.title}</dt>
                <dd>
                  <span className="numeral block font-display text-5xl font-semibold sm:text-6xl">{p.figure}</span>
                  <span className="mt-4 block font-display text-xl font-semibold">{p.title}</span>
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
  { title: certification.title, href: certification.href },
  { title: "Code on GitHub", href: socials[0].href },
  { title: "Technical writing on Medium", href: socials[2].href },
];

const get = [
  ["Design and build", "The person who draws the architecture also writes the code."],
  ["Modern stack", "TypeScript, NestJS, Next.js, React Native and AWS."],
  ["A stronger team", "Code review and mentoring that raise everyone's work."],
];

export function About() {
  const [more, setMore] = useState(false);
  return (
    <>
      <Section id="about" title="You talk to the person who builds it.">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_22rem]">
          <Reveal>
            <div className="grid gap-8 text-lg text-muted-foreground md:grid-cols-2">
              <p>I am a senior full-stack engineer and technical lead. I build payment, real-time and AI-enabled systems, mostly in TypeScript.</p>
              <p>I started on Android in 2019, moved through React into full-stack work, and have led cross-functional teams since 2022.</p>
              {more && (
                <div className="md:col-span-2">
                  <p>Today I own architecture and technical direction at {profile.company}: service design, AWS infrastructure, delivery pipelines and security. I work with teams in English, with a full working day of overlap in any time zone.</p>
                  <p className="mt-6 font-semibold text-foreground">Articles</p>
                  <ul className="mt-2 space-y-2 text-base">
                    {writing.map((title) => <li key={title}><a href={socials[2].href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:underline">{title}</a></li>)}
                  </ul>
                </div>
              )}
            </div>
            <button onClick={() => setMore(!more)} aria-expanded={more} className="text-link mt-5">{more ? "Read less" : "Read more"}</button>
            <h3 className="sr-only">What you get</h3>
            <ul className="mt-12 grid gap-8 sm:grid-cols-3">
              {get.map(([title, text]) => (
                <li key={title} className="border-t-2 border-foreground pt-4">
                  <p className="font-display text-xl font-semibold">{title}</p>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-muted-foreground">{education[0].degree}, {education[0].school}, {education[0].period}</p>
            <h3 className="sr-only">Proof you can check</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {links.map((l) => (
                <li key={l.title}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="panel group flex items-center gap-2 px-4 py-3 font-medium transition-colors hover:border-signal">
                    {l.href === certification.href && <BadgeCheck className="h-5 w-5 text-success" />}
                    {l.title}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><Download className="h-4 w-4" /> Download CV</a>
          </Reveal>
          <Reveal delay={0.15}><IdCard /></Reveal>
        </div>
      </Section>
    </>
  );
}

export function Background() {
  return (
    <>
      <section id="faq" aria-labelledby="faq-title" className="py-16 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 id="faq-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">Answers before you ask</h2>
            <p className="mt-3 text-lg text-muted-foreground">What hiring teams and founders raise on a first call.</p>
          </div>
          <Accordion type="single" collapsible defaultValue={faqs[0].q} className="space-y-3">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="rounded-2xl border border-hairline bg-surface px-5 data-[state=open]:border-primary data-[state=open]:bg-accent">
                <AccordionTrigger className="text-left font-display text-lg font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
