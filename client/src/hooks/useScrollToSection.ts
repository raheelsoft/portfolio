import { useCallback } from "react";

/**
 * Smooth-scrolls to a section. Offsetting for the fixed header is handled in
 * CSS via `scroll-margin-top` on `section[id]`, so this only has to ask the
 * browser to scroll — no manual offset maths, no synthetic scroll events.
 */
export function useScrollToSection() {
  return useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    // Keep the keyboard in step with the viewport.
    element.setAttribute("tabindex", "-1");
    element.focus({ preventScroll: true });
  }, []);
}
