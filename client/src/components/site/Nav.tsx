import { useTheme } from "@/components/ThemeProvider";
import { profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { motion, useScroll } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { MouseEvent, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "wouter";

const ITEMS = [
  ["work", "Work"],
  ["services", "Services"],
  ["process", "Process"],
  ["about", "About"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const toggle = (e: MouseEvent) => {
    const root = document.documentElement;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!doc.startViewTransition) return toggleTheme();
    root.style.setProperty("--wipe-x", `${e.clientX}px`);
    root.style.setProperty("--wipe-y", `${e.clientY}px`);
    doc.startViewTransition(() => {
      flushSync(toggleTheme);
      root.classList.toggle("dark", theme !== "dark");
    });
  };
  return (
    <button onClick={toggle} className="grid h-10 w-10 place-items-center rounded-full border border-input hover:border-primary" aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}>
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const link = ([id, label]: string[]) => (
    <a
      key={id}
      href={`/#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className={cn("relative rounded-full px-3 py-1.5 text-[15px] transition-colors hover:text-foreground", active === id ? "text-foreground" : "text-muted-foreground")}
    >
      {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" />}
      {label}
    </a>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg font-extrabold" onClick={() => window.scrollTo({ top: 0 })}>
          {profile.name}
        </Link>
        <nav aria-label="Sections" className="isolate hidden items-center gap-1 lg:flex">{ITEMS.map(link)}</nav>
        <div className="flex items-center gap-2">
          <ThemeButton />
          <a href="/#contact" className="btn-primary !hidden !h-10 sm:!inline-flex">Book a call</a>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-input lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Sections" className="isolate container flex flex-col gap-1 pb-4 lg:hidden">{ITEMS.map(link)}</nav>
      )}
      <motion.div aria-hidden className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-signal" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
