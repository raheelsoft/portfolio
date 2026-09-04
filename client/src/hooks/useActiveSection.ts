import { useEffect, useState } from "react";

/**
 * Sections the navbar can highlight, in document order. Keep this in sync
 * with the nav items in Navbar.tsx.
 */
export const SECTION_IDS = [
  "about",
  "services",
  "experience",
  "skills",
  "projects",
  "education",
  "certificates",
  "contact",
  "book-appointment",
] as const;

/** Distance from the top of the viewport that counts as "under the header". */
const HEADER_LINE = 96;

/**
 * Tracks which section is currently under the header.
 *
 * An IntersectionObserver is used purely as the trigger — it fires only when a
 * section edge crosses the header band, so nothing runs on the main thread in
 * between. The active section is then resolved from all section positions:
 * the last one whose top has passed the header line. Resolving over every
 * section (rather than only the intersecting ones) keeps the answer correct
 * when two sections straddle the band at once.
 */
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length) return;

    const resolve = () => {
      let current = "";
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= HEADER_LINE) current = el.id;
        else break;
      }
      // Before the first section has reached the header, highlight nothing.
      setActiveSection(current);
    };

    const observer = new IntersectionObserver(resolve, {
      rootMargin: `-${HEADER_LINE}px 0px -60% 0px`,
      threshold: 0,
    });

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}
