import { Projects } from "../types";

/**
 * Deterministic cover art for projects.
 *
 * Client screenshots are neither ours to publish nor reliably hostable, so each
 * project gets an abstract composition generated from its own text instead. The
 * motif is chosen from what the project actually is, and the seed is derived
 * from its title — so a given project always draws the same picture, and two
 * projects sharing a motif still differ.
 */

export type Motif =
  | "flow"
  | "records"
  | "approval"
  | "pulse"
  | "branch"
  | "gauge"
  | "rooms"
  | "bay"
  | "scan"
  | "funnel";

/** FNV-1a — small, stable, and good enough to seed a PRNG. */
export function hashString(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 — tiny seeded PRNG, so covers are stable across renders. */
export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Ordered most-specific first: several projects mention "hospital", so the
 * domain-defining words (equipment, accommodation, automobile) must win before
 * the generic clinical fallback.
 */
const RULES: { test: RegExp; motif: Motif; label: string }[] = [
  { test: /gift|fintech|payment|stripe|banking|transaction/, motif: "flow", label: "Fintech · Payments" },
  { test: /laborator|specimen|lab report/, motif: "records", label: "Clinical records" },
  { test: /procure|bidding|purchase request|tender/, motif: "approval", label: "Procurement" },
  { test: /git flow|git extension|branching|version control|bitbucket/, motif: "branch", label: "Developer tooling" },
  { test: /equipment|machine service|asset track/, motif: "gauge", label: "Asset maintenance" },
  { test: /accommodation|facilit|housing|\broom/, motif: "rooms", label: "Facilities" },
  { test: /automobile|vehicle|workshop|repair|job card/, motif: "bay", label: "Workshop operations" },
  { test: /attendance|face recognition|qr code|biometric|geolocation/, motif: "scan", label: "Workforce" },
  { test: /lead generation|scraping|\bcrm\b|funnel|prospect/, motif: "funnel", label: "Growth" },
  { test: /hospital|patient|healthcare|clinical/, motif: "pulse", label: "Healthcare platform" },
];

export function resolveMotif(project: Projects): { motif: Motif; label: string } {
  const haystack = [
    project.title,
    project.description,
    ...(project.technologies ?? []),
  ]
    .join(" ")
    .toLowerCase();

  for (const rule of RULES) {
    if (rule.test.test(haystack)) return { motif: rule.motif, label: rule.label };
  }
  return { motif: "flow", label: "Product engineering" };
}
