import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { GraduationCap } from "lucide-react";
import { Educations } from "../types";

export default function Education({ education }: { education: Educations[] }) {
  return (
    <Section id="education">
      <SectionHeading
        id="education"
        eyebrow="Education"
        title="Where I studied"
        lede="Formal grounding in computer science, plus everything since learned by shipping."
      />

      <ol className="mt-4">
        {education.map((edu, index) => (
          <Reveal
            key={index}
            as="li"
            delay={Math.min(index, 4) * 0.06}
            className="grid gap-x-12 gap-y-3 border-b border-hairline py-8 md:grid-cols-12"
          >
            <div className="md:col-span-3">
              <p className="font-mono text-eyebrow uppercase text-muted-foreground">
                {edu.period}
              </p>
            </div>

            <div className="flex gap-4 md:col-span-9">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded border border-hairline bg-surface">
                {edu.logo ? (
                  <img
                    src={edu.logo}
                    alt=""
                    loading="lazy"
                    className="h-6 w-6 object-contain"
                  />
                ) : (
                  <GraduationCap className="h-5 w-5 text-primary" />
                )}
              </span>

              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-[15px] text-muted-foreground">
                  {edu.institution}
                </p>
                {edu.description && (
                  <p className="measure mt-2 text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
