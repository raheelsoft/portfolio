import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { Jobs } from "../types";

/**
 * Responsibilities arrive from the sheet with light markdown-ish emphasis:
 * `**Label:** detail` for a labelled line and `**Label**` for a sub-heading.
 */
function Responsibility({ text }: { text: string }) {
  const labelled = text.match(/^\*\*(.+?):\*\*\s*(.*)$/);
  if (labelled) {
    return (
      <li className="text-[15px] leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">{labelled[1]}:</span>{" "}
        {labelled[2]}
      </li>
    );
  }

  if (text.startsWith("**") && text.endsWith("**")) {
    return (
      <li className="pt-3 font-mono text-eyebrow uppercase text-foreground">
        {text.replace(/\*\*/g, "")}
      </li>
    );
  }

  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
      <span aria-hidden className="mt-2.5 h-px w-3 flex-shrink-0 bg-hairline" />
      <span>{text}</span>
    </li>
  );
}

export default function Experience({
  experience: workExperience,
}: {
  experience: Jobs[];
}) {
  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        eyebrow="Experience"
        title="Where I have worked"
        lede="Roles across product engineering and technical leadership, most recent first."
      />

      <ol className="mt-4">
        {workExperience.map((job, index) => (
          <Reveal
            key={index}
            as="li"
            delay={Math.min(index, 4) * 0.06}
            className="grid gap-x-12 gap-y-5 border-b border-hairline py-10 md:grid-cols-12 lg:py-12"
          >
            {/* Period rail */}
            <div className="md:col-span-3">
              <p className="font-mono text-eyebrow uppercase text-muted-foreground">
                {job.period}
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                {job.companyLogo && (
                  <img
                    src={job.companyLogo}
                    alt=""
                    loading="lazy"
                    className="h-6 w-6 flex-shrink-0 rounded object-contain"
                  />
                )}
                <span className="text-sm font-medium text-foreground">
                  {job.company}
                </span>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
            </div>

            {/* Detail */}
            <div className="md:col-span-9">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-semibold tracking-tight text-foreground">
                {job.title}
                {job.type && (
                  <span className="rounded border border-hairline px-2 py-0.5 font-mono text-eyebrow font-normal uppercase text-muted-foreground">
                    {job.type}
                  </span>
                )}
              </h3>

              {job.responsibilities?.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {job.responsibilities
                    .filter((r) => r.trim())
                    .map((r, i) => (
                      <Responsibility key={i} text={r} />
                    ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
