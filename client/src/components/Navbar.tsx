import { useTheme } from "@/components/ThemeProvider";
import { useScrollToSection } from "@/hooks/useScrollToSection";
import { cn } from "@/lib/utils";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PersonalInfo } from "../types";

const NAV_ITEMS = [
  { label: "About", sectionId: "about" },
  { label: "Services", sectionId: "services" },
  { label: "Experience", sectionId: "experience" },
  { label: "Skills", sectionId: "skills" },
  { label: "Work", sectionId: "projects" },
  { label: "Contact", sectionId: "contact" },
];

export default function Navbar({
  activeSection,
  personalInfo,
}: {
  activeSection: string;
  personalInfo: PersonalInfo;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const scrollToSection = useScrollToSection();
  const frame = useRef<number | null>(null);

  // Read layout once per animation frame instead of once per scroll event.
  useEffect(() => {
    const measure = () => {
      frame.current = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(window.scrollY > 12);
      setProgress(max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0);
    };
    const onScroll = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  // Close the mobile sheet on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isScrolled
          ? "border-b border-hairline bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      {/* Reading progress */}
      <div
        aria-hidden
        className="absolute left-0 top-0 h-px bg-primary transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />

      <div className="container">
        <div className="flex h-16 items-center justify-between gap-6">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-baseline gap-1 font-display text-[15px] font-semibold tracking-tight text-foreground"
          >
            {personalInfo?.name}
            <span className="h-1 w-1 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
          </button>

          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  onClick={() => go(item.sectionId)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px bg-primary transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              onClick={() => go("contact")}
              className="hidden h-9 items-center rounded-md border border-hairline px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted md:inline-flex"
            >
              Get in touch
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-hairline bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 md:hidden",
          mobileOpen
            ? "max-h-[70vh] border-b opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Sections" className="container flex flex-col py-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              onClick={() => go(item.sectionId)}
              aria-current={activeSection === item.sectionId ? "true" : undefined}
              className={cn(
                "flex items-center justify-between border-b border-hairline py-3.5 text-left text-[15px] transition-colors last:border-0",
                activeSection === item.sectionId
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {item.label}
              {activeSection === item.sectionId && (
                <span className="h-1 w-1 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
