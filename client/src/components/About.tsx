import { Eyebrow, Reveal, Section } from "@/components/ui/section";

export default function About({ summary }: { summary: string }) {
  const paragraphs = summary?.split("\n").filter((p) => p.trim()) ?? [];
  if (!paragraphs.length) return null;

  const [lead, ...rest] = paragraphs;

  return (
    <Section id="about">
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Reveal>
              <Eyebrow>About</Eyebrow>
              <h2
                id="about-heading"
                className="mt-5 text-display-sm font-semibold text-foreground"
              >
                Who I am
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-8">
          <Reveal delay={0.06}>
            <p
              className="measure text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: lead }}
            />
          </Reveal>

          {rest.length > 0 && (
            <div className="mt-8 space-y-5 border-t border-hairline pt-8">
              {rest.map((paragraph, index) => (
                <Reveal key={index} delay={0.06 + index * 0.05}>
                  <p
                    className="measure text-base leading-relaxed text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
