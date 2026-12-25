import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { certification, education, faqs, profile, socials, writing } from "@/data/portfolio";
import { BadgeCheck } from "lucide-react";
import { Reveal, Section } from "./Reveal";

const facts = [
  ["Role", `${profile.title}, ${profile.company}`],
  ["Based in", profile.location],
  ["Overlap", profile.hours],
  ["Notice", profile.notice],
];

const get = [
  "Someone who can design the system and also write it.",
  "Plain written updates, so remote work does not stall.",
  "Tests, monitoring and security treated as part of the feature.",
  "Mentoring and code review that raises the rest of the team.",
];

export function About() {
  const medium = socials.find((s) => s.label === "Medium")!.href;
  return (
    <>
      <Section id="about" title="About me">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="max-w-xl space-y-4 text-lg">
              <p>I am a senior full-stack engineer and technical lead. I build payment, real-time and AI-enabled systems, mostly in TypeScript, and I have led cross-functional teams since 2022.</p>
              <p className="text-muted-foreground">I started on Android in 2019, moved through React into full-stack work at Pikes Soft, and now own architecture and technical direction there.</p>
            </div>
            <h3 className="mb-3 mt-8 text-xl font-bold">What you get</h3>
            <ul className="max-w-xl list-disc space-y-2 pl-5 text-muted-foreground marker:text-signal">
              {get.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="panel overflow-hidden">
              {profile.photo && <img src={profile.photo} alt={profile.name} className="aspect-[4/3] w-full object-cover" />}
              <dl className="divide-y divide-hairline">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 px-5 py-4">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="credentials" title="Certification, writing and education">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <a href={certification.href} target="_blank" rel="noopener noreferrer" className="panel group flex items-start gap-4 p-6 transition-transform hover:-translate-y-1">
              <BadgeCheck className="h-10 w-10 shrink-0 text-success" />
              <span>
                <span className="block font-display text-xl font-bold group-hover:text-primary">{certification.title}</span>
                <span className="block text-muted-foreground">{certification.date}. Verify on Credly.</span>
              </span>
            </a>
            <h3 className="mb-2 mt-10 text-xl font-bold">Education</h3>
            <ul className="divide-y divide-hairline">
              {education.map((e) => (
                <li key={e.degree} className="py-4">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-muted-foreground">{e.school}, {e.period}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mb-2 text-xl font-bold">Articles on Medium</h3>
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

      <Section id="faq" title="Common questions">
        <Accordion type="single" collapsible className="max-w-3xl">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-hairline">
              <AccordionTrigger className="text-left font-display text-lg font-bold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </>
  );
}
