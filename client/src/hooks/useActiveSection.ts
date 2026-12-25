import { useEffect, useState } from "react";

/**
 * Sections the navbar can highlight, in document order. Keep this in sync
 * with the nav items in Navbar.tsx.
 */
export const SECTION_IDS = ["work", "services", "process", "about", "experience", "contact"] as const;

/** Distance from the top of the viewport that counts as "under the header". */
const HEADER_LINE = 96;

/**
 * Tracks which section is currently under the header: the last one whose top
 * has passed the header line. It follows scroll events rather than an
 * IntersectionObserver, which stays silent when a jump (such as "Back to top")
 * skips from one spot with no section in the band to another.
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

    resolve();
    window.addEventListener("scroll", resolve, { passive: true });
    return () => window.removeEventListener("scroll", resolve);
  }, []);

  return activeSection;
}
