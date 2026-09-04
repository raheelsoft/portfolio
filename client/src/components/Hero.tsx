import { useScrollToSection } from "@/hooks/useScrollToSection";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import useLoadIcons from "../hooks/useLoadIcons";
import { getIconComponent } from "../lib/utils";
import { PersonalInfo, SocialLinks } from "../types";

const DEFAULT_ROLES = ["Technical Lead", "Full-Stack Engineer"];

export default function Hero({
  personalInfo,
  socialLinks,
}: {
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks[];
}) {
  const scrollToSection = useScrollToSection();
  const icons = useLoadIcons();
  const reduced = useReducedMotion();

  const roles = personalInfo?.roles?.length
    ? personalInfo.roles.slice(0, 2)
    : personalInfo?.title
      ? [personalInfo.title]
      : DEFAULT_ROLES;

  const [firstName, ...restName] = (personalInfo?.name ?? "").split(" ");

  const stats = [
    { value: `${personalInfo?.experience ?? "8"}+`, label: "Years experience" },
    { value: personalInfo?.projectsShipped || "20+", label: "Projects shipped" },
    { value: personalInfo?.usersServed || "10K+", label: "Users served" },
    { value: personalInfo?.commitment || "100%", label: "Commitment" },
  ];

  // One staggered entrance for the whole left column.
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : 0.07 } },
  };
  const item = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
        },
      };

  return (
    <section id="hero" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div aria-hidden className="grid-texture absolute inset-0 -z-10" />

      <div className="container">
        <div className="grid items-center gap-x-12 gap-y-16 lg:grid-cols-12">
          {/* ── Left: the statement ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-eyebrow uppercase text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-40" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                Available for new work
                {personalInfo?.location && (
                  <>
                    <span aria-hidden className="h-3 w-px bg-hairline" />
                    {personalInfo.location}
                  </>
                )}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-7 text-display-md font-semibold text-foreground sm:text-display-lg xl:text-display-xl"
            >
              {firstName}
              {restName.length > 0 && (
                <>
                  {" "}
                  <span className="text-muted-foreground">{restName.join(" ")}</span>
                </>
              )}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm uppercase tracking-[0.16em] text-foreground"
            >
              {roles.map((role, i) => (
                <span key={role} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="text-primary">·</span>}
                  {role}
                </span>
              ))}
            </motion.p>

            {personalInfo?.tagline && (
              <motion.p
                variants={item}
                className="measure mt-8 text-lg leading-relaxed text-muted-foreground"
              >
                {personalInfo.tagline}
              </motion.p>
            )}

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection("contact")}
                className="group inline-flex h-11 items-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              {personalInfo?.resumeLink && (
                <a
                  href={personalInfo.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-hairline px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              )}
            </motion.div>

            {socialLinks?.length > 0 && (
              <motion.div variants={item} className="mt-10 flex items-center gap-3">
                <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                  Elsewhere
                </span>
                <span aria-hidden className="h-px w-8 bg-hairline" />
                <ul className="flex items-center gap-1">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {getIconComponent(icons, social?.icon, "h-[18px] w-[18px]")}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>

          {/* ── Right: portrait ── */}
          {personalInfo?.profileImage && (
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.98 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
            >
              {/* Offset frame — depth without a drop shadow. */}
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 h-full w-full rounded-lg border border-hairline"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-hairline bg-surface-raised">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Stats ── */}
        <motion.dl
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden border-t border-hairline sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="pt-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1.5 block font-mono text-eyebrow uppercase text-muted-foreground">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className="mt-16 flex justify-center lg:mt-20">
          <button
            onClick={() => scrollToSection("about")}
            className="group inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            Scroll
          </button>
        </div>
      </div>
    </section>
  );
}
