import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { useScrollToSection } from "@/hooks/useScrollToSection";
import { ArrowRight } from "lucide-react";
import { Service } from "../types";

// Shown when the Services sheet is empty.
const DEFAULT_SERVICES: Service[] = [
  {
    title: "Full-Stack Build",
    subtitle: "End-to-end product",
    description:
      "I design, build and deploy your entire product — from database schema to production UI — with performance and scalability baked in.",
    features: [
      "React / Next.js frontend",
      "Node.js / Express API",
      "PostgreSQL or MongoDB",
      "AWS or Vercel deployment",
      "CI/CD pipeline setup",
    ],
    timeline: "6–12 weeks",
    cta: "Discuss this",
    icon: "",
  },
  {
    title: "Technical Leadership",
    subtitle: "Ongoing engagement",
    description:
      "Embedded senior engineer for your team — code reviews, architecture decisions, sprint planning and mentoring.",
    features: [
      "Sprint leadership & planning",
      "Code reviews & PR mentoring",
      "Architecture consultations",
      "Team onboarding support",
      "Performance optimisation",
    ],
    timeline: "Ongoing, 20–40 hrs / week",
    cta: "Discuss this",
    icon: "",
  },
  {
    title: "Launch & Handover",
    subtitle: "Audit + documentation",
    description:
      "I audit your existing codebase, fix critical issues, document everything and hand it over so your team can run it independently.",
    features: [
      "Full codebase audit",
      "Critical bug fixes",
      "Architecture documentation",
      "Runbooks & deployment guides",
      "2-week post-handover support",
    ],
    timeline: "2–4 weeks",
    cta: "Discuss this",
    icon: "",
  },
];

export default function Services({ services }: { services?: Service[] }) {
  const items = services?.length ? services : DEFAULT_SERVICES;
  const scrollToSection = useScrollToSection();

  return (
    <Section id="services" tone="raised">
      <SectionHeading
        id="services"
        eyebrow="Services"
        title="Ways we can work together"
        lede="Pick the engagement that matches where your product is today. Every one starts with a conversation about what you are actually trying to ship."
      />

      <div className="grid divide-y divide-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((service, i) => (
          <Reveal
            key={service.title ?? i}
            delay={i * 0.08}
            className="flex flex-col pt-10 md:px-8 md:pt-12 md:first:pl-0 md:last:pr-0"
          >
            <span className="font-mono text-eyebrow uppercase text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
              {service.title}
            </h3>

            {service.subtitle && (
              <p className="mt-1.5 font-mono text-eyebrow uppercase text-muted-foreground">
                {service.subtitle}
              </p>
            )}

            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              {service.description}
            </p>

            {service.features?.length > 0 && (
              <ul className="mt-7 space-y-3 border-t border-hairline pt-6">
                {service.features.map((feature, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-3 text-[15px] leading-snug text-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 h-px w-3 flex-shrink-0 bg-primary"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
              {service.timeline && (
                <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                  {service.timeline}
                </span>
              )}
              <button
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {service.cta || "Discuss this"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
