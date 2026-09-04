import { useScrollToSection } from "@/hooks/useScrollToSection";
import { ArrowUp } from "lucide-react";
import useLoadIcons from "../hooks/useLoadIcons";
import { getIconComponent } from "../lib/utils";
import { PersonalInfo, SocialLinks } from "../types";

const FOOTER_LINKS = [
  { label: "About", sectionId: "about" },
  { label: "Services", sectionId: "services" },
  { label: "Experience", sectionId: "experience" },
  { label: "Work", sectionId: "projects" },
  { label: "Contact", sectionId: "contact" },
];

export default function Footer({
  socialLinks,
  personalInfo,
}: {
  socialLinks: SocialLinks[];
  personalInfo: PersonalInfo;
}) {
  const icons = useLoadIcons();
  const scrollToSection = useScrollToSection();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold tracking-tight text-foreground">
              {personalInfo?.name}
            </p>
            {personalInfo?.title && (
              <p className="mt-1.5 font-mono text-eyebrow uppercase text-muted-foreground">
                {personalInfo.title}
              </p>
            )}
            {personalInfo?.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="link-underline mt-5 inline-flex text-sm"
              >
                {personalInfo.email}
              </a>
            )}
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <h2 className="font-mono text-eyebrow uppercase text-muted-foreground">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <button
                    onClick={() => scrollToSection(link.sectionId)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {socialLinks?.length > 0 && (
            <div className="md:col-span-3">
              <h2 className="font-mono text-eyebrow uppercase text-muted-foreground">
                Elsewhere
              </h2>
              <ul className="mt-4 space-y-2.5">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm capitalize text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {getIconComponent(icons, social?.icon, "h-4 w-4")}
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground">
            © {year} {personalInfo?.name} · Built with React, TypeScript &amp; Tailwind
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
