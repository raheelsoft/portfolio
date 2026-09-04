import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { Award, ArrowUpRight } from "lucide-react";
import { Certificate } from "../types";

export default function Certificates({
  certificates,
}: {
  certificates: Certificate[];
}) {
  if (!certificates?.length) return null;

  return (
    <Section id="certificates" tone="raised">
      <SectionHeading
        id="certificates"
        eyebrow="Credentials"
        title="Licenses & certificates"
        lede={`${certificates.length} verified credentials from platform and cloud vendors.`}
      />

      <ul className="mt-4 grid md:grid-cols-2 md:gap-x-12">
        {certificates.map((cert, i) => (
          <Reveal
            key={i}
            as="li"
            delay={Math.min(i, 5) * 0.05}
            className="border-b border-hairline py-7"
          >
            <div className="flex gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded border border-hairline bg-surface">
                {cert.logo ? (
                  <img
                    src={cert.logo}
                    alt=""
                    loading="lazy"
                    className="h-6 w-6 object-contain"
                  />
                ) : (
                  <Award className="h-5 w-5 text-primary" />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-medium leading-snug text-foreground">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                  {cert.date && (
                    <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                      {cert.date}
                    </span>
                  )}
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      View credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    cert.credentialId && (
                      <span className="truncate font-mono text-xs text-muted-foreground">
                        ID {cert.credentialId}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
