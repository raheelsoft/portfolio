import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { ProjectCover } from "@/components/ui/project-cover";
import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Projects } from "../types";

/**
 * Client screenshots are other people's work product and were served from an
 * access-controlled host, so projects ship with generated cover art instead.
 * Flip this on to use the `images` column again for work we own outright.
 */
const USE_CLIENT_SCREENSHOTS = false;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80";

function metaLine(project: Projects) {
  return [project.role, project.company].filter(Boolean).join(" · ");
}

/* ------------------------------------------------------------------- Row */

/**
 * One project as a full-width editorial row: a large screenshot on one side,
 * the write-up on the other, alternating sides down the page. The whole row is
 * a single control that opens the case-study dialog.
 */
function ProjectRow({
  project,
  index,
  total,
  onOpen,
}: {
  project: Projects;
  index: number;
  total: number;
  onOpen: () => void;
}) {
  const cover = USE_CLIENT_SCREENSHOTS
    ? project.images?.[0] || project.image
    : undefined;
  const reversed = index % 2 === 1;
  const shownTech = project.technologies.slice(0, 5);
  const restTech = project.technologies.length - shownTech.length;
  // The single strongest outcome, pulled out so each row reads as a result.
  const headline = project.impacts?.find((i) => i.trim())?.trim();

  return (
    <Reveal as="li" className="border-b border-hairline">
      <div className="group relative grid items-center gap-x-14 gap-y-8 py-12 lg:grid-cols-12 lg:py-16">
        <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
          {cover ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-hairline bg-surface-raised">
              <ImageWithFallback
                src={cover}
                fallbackSrc={FALLBACK_IMAGE}
                alt=""
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {(project.images?.length ?? 0) > 1 && (
                <span className="absolute bottom-3 right-3 rounded border border-hairline bg-background/85 px-2 py-1 font-mono text-eyebrow uppercase text-muted-foreground backdrop-blur">
                  {project.images!.length} screens
                </span>
              )}
            </div>
          ) : (
            <ProjectCover
              project={project}
              className="aspect-[16/10] rounded-md border border-hairline transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          )}
        </div>

        <div
          className={cn("lg:col-span-5", reversed && "lg:order-1")}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-eyebrow text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="h-px w-6 bg-hairline" />
            <span className="font-mono text-eyebrow uppercase text-muted-foreground">
              {project.period}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
            {/* The stretched control makes the whole row activatable while
                keeping the accessible name on the project title. */}
            <button
              onClick={onOpen}
              className="text-left after:absolute after:inset-0 after:rounded-md after:content-['']"
            >
              {project.title}
              <span className="sr-only">
                {" "}
                — project {index + 1} of {total}, open case study
              </span>
            </button>
          </h3>

          {metaLine(project) && (
            <p className="mt-2 text-sm text-muted-foreground">{metaLine(project)}</p>
          )}

          <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {headline && (
            <p
              className="mt-5 border-l-2 border-primary pl-4 text-[15px] leading-relaxed text-foreground"
              dangerouslySetInnerHTML={{ __html: headline }}
            />
          )}

          <ul className="mt-6 flex flex-wrap gap-2">
            {shownTech.map((tech, i) => (
              <li
                key={i}
                className="rounded border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {tech}
              </li>
            ))}
            {restTech > 0 && (
              <li className="px-1 py-1 font-mono text-xs text-muted-foreground">
                +{restTech}
              </li>
            )}
          </ul>

          <p className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground">
            View case study
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/* ----------------------------------------------------------------- Modal */

function ProjectModal({
  project,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  project: Projects;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  // Arrow keys move between projects while the dialog is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPrev, onNext]);

  const hasImages =
    USE_CLIENT_SCREENSHOTS && Boolean(project.images?.length || project.image);
  const highlights = project.highlights?.filter((h) => h.trim()) ?? [];
  const impacts = project.impacts?.filter((i) => i.trim()) ?? [];

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-lg border border-hairline bg-background p-0">
        <DialogTitle className="sr-only">{project.title}</DialogTitle>
        <DialogDescription className="sr-only">{project.description}</DialogDescription>

        <div className="flex flex-shrink-0 items-center justify-between border-b border-hairline px-5 py-3.5">
          <span className="font-mono text-eyebrow uppercase text-muted-foreground">
            Project {index + 1} / {total}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={onPrev}
              disabled={index === 0}
              aria-label="Previous project"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={onNext}
              disabled={index === total - 1}
              aria-label="Next project"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <DialogPrimitive.Close
              aria-label="Close"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>
        </div>

        <div className="project-carousel-dialog max-h-[calc(90vh-57px)] overflow-y-auto">
          <div className="border-b border-hairline bg-surface-raised">
            {!hasImages ? (
              <ProjectCover project={project} className="aspect-[16/9]" showCaption={false} />
            ) : project.images?.length ? (
                <Carousel showArrows showStatus={false} showThumbs={false} infiniteLoop emulateTouch>
                  {project.images.map((src, i) => (
                    <div key={i} className="aspect-[16/9]">
                      <ImageWithFallback
                        src={src}
                        fallbackSrc={FALLBACK_IMAGE}
                        alt={`${project.title}, screenshot ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </Carousel>
            ) : (
              <div className="aspect-[16/9]">
                <ImageWithFallback
                  src={project.image!}
                  fallbackSrc={FALLBACK_IMAGE}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="grid gap-x-12 gap-y-10 px-6 py-8 sm:px-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="font-mono text-eyebrow uppercase text-muted-foreground">
                {project.period}
                {metaLine(project) && (
                  <>
                    <span aria-hidden className="px-2 text-hairline">/</span>
                    {metaLine(project)}
                  </>
                )}
              </p>

              <h2 className="mt-3 text-display-sm font-semibold text-foreground">
                {project.title}
              </h2>

              <p className="measure mt-5 text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {highlights.length > 0 && (
                <div className="mt-9 border-t border-hairline pt-6">
                  <h3 className="font-mono text-eyebrow uppercase text-foreground">
                    Key achievements
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="mt-2.5 h-px w-3 flex-shrink-0 bg-primary" />
                        <span dangerouslySetInnerHTML={{ __html: h }} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {impacts.length > 0 && (
                <div className="mt-9 border-t border-hairline pt-6">
                  <h3 className="font-mono text-eyebrow uppercase text-foreground">
                    Impact
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {impacts.map((imp, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="mt-2.5 h-px w-3 flex-shrink-0 bg-primary" />
                        <span dangerouslySetInnerHTML={{ __html: imp }} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-9 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
                    >
                      Live site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                    >
                      <Github className="h-4 w-4" />
                      Source
                    </a>
                  )}
                </div>
              )}
            </div>

            <aside className="md:col-span-1">
              <h3 className="font-mono text-eyebrow uppercase text-muted-foreground">Stack</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <li
                    key={i}
                    className="rounded border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <dl className="mt-8 space-y-3 border-t border-hairline pt-6 text-sm">
                {project.role && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Role</dt>
                    <dd className="text-right font-medium text-foreground">{project.role}</dd>
                  </div>
                )}
                {project.company && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Company</dt>
                    <dd className="text-right font-medium text-foreground">{project.company}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Period</dt>
                  <dd className="text-right font-medium text-foreground">{project.period}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* --------------------------------------------------------------- Section */

const INITIAL_VISIBLE = 6;

export default function Project({ projects }: { projects: Projects[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);
  const hidden = projects.length - visible.length;

  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        eyebrow="Selected work"
        title="Things I have built"
        lede={`${projects.length} projects shipped to production. Open any one for the brief, the stack and what it changed.`}
      />

      <ol className="mt-4">
        {visible.map((project, i) => (
          <ProjectRow
            key={i}
            project={project}
            index={i}
            total={projects.length}
            onOpen={() => setSelected(i)}
          />
        ))}
      </ol>

      {hidden > 0 && (
        <div className="pt-12 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-hairline px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
          >
            Show {hidden} more {hidden === 1 ? "project" : "projects"}
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      )}

      {selected !== null && projects[selected] && (
        <ProjectModal
          project={projects[selected]}
          index={selected}
          total={projects.length}
          onClose={() => setSelected(null)}
          onPrev={() => setSelected((p) => (p !== null && p > 0 ? p - 1 : p))}
          onNext={() =>
            setSelected((p) => (p !== null && p < projects.length - 1 ? p + 1 : p))
          }
        />
      )}
    </Section>
  );
}
