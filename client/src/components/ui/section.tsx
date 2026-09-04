import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

/**
 * Shared layout primitives for the editorial sections.
 *
 * Every section on the page is built from these so the vertical rhythm,
 * measure and heading treatment stay identical without each component
 * re-declaring them.
 */

/* ---------------------------------------------------------------- Reveal */

/**
 * A single entrance animation: a short fade with a small upward drift,
 * played once when the element scrolls into view. Collapses to a plain
 * div when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* --------------------------------------------------------------- Section */

export function Section({
  id,
  children,
  className,
  tone = "default",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  /** `raised` gives the section a faintly different ground plus hairline edges. */
  tone?: "default" | "raised";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "section-y relative",
        tone === "raised" && "border-y border-hairline bg-surface-raised",
        className,
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/* --------------------------------------------------------------- Eyebrow */

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("eyebrow", className)}>
      <span aria-hidden className="h-px w-6 bg-primary" />
      {children}
    </span>
  );
}

/* -------------------------------------------------------- SectionHeading */

/**
 * The two-column editorial header used by every section: label and title
 * on the left, optional supporting copy on the right. On narrow screens it
 * stacks into a single column.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  aside,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Right-hand slot; falls back to `lede` when omitted. */
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-x-12 gap-y-6 border-b border-hairline pb-10 md:grid-cols-12",
        className,
      )}
    >
      <div className="md:col-span-7">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-heading`}
            className="mt-5 text-display-sm font-semibold text-foreground sm:text-display-md"
          >
            {title}
          </h2>
        </Reveal>
      </div>

      {(aside || lede) && (
        <div className="flex items-end md:col-span-5">
          <Reveal delay={0.08}>
            {aside ?? (
              <p className="measure text-base leading-relaxed text-muted-foreground">
                {lede}
              </p>
            )}
          </Reveal>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Rule */

export function Rule({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-hairline", className)} />;
}
