import FlowStrip from "@/components/site/FlowStrip";
import Footer from "@/components/site/Footer";
import Nav from "@/components/site/Nav";
import { Devices, featuredScreens } from "@/components/site/Screens";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/data/portfolio";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import { Link, useParams } from "wouter";

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!project) return;
    const previous = document.title;
    document.title = `${project.title} | Raheel Butt`;
    return () => { document.title = previous; };
  }, [project]);

  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length];
  const screens = featuredScreens[project.slug];

  return (
    <>
      <Nav />
      <main className="container py-10 sm:py-16">
        <a href="/#work" className="text-link">Back to all work</a>
        {screens && (
          <figure className="ink blueprint mt-8 flex flex-col items-center overflow-hidden rounded-xl px-4 py-8">
            <div aria-hidden className="h-[160px] w-[246px] [&>div]:origin-top-left [&>div]:scale-[0.41] min-[400px]:h-[195px] min-[400px]:w-[300px] min-[400px]:[&>div]:scale-50 sm:h-[312px] sm:w-[480px] sm:[&>div]:scale-[0.8] md:h-[390px] md:w-[600px] md:[&>div]:scale-100">
              <Devices key={project.slug} {...screens} />
            </div>
            <figcaption className="mt-4 text-sm text-muted-foreground">Illustration of the product, not a real screen.</figcaption>
          </figure>
        )}
        <article className="mt-8 grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <Reveal>
            <p className="text-muted-foreground">{project.domain}, {project.period}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-xl text-muted-foreground">{project.summary}</p>
            {project.role && <><h2 className="mt-10 text-2xl font-bold">My role</h2><p className="mt-2 text-lg">{project.role}</p></>}
            <h2 className="mt-10 text-2xl font-bold">What was done</h2>
            <ul className="mt-3 max-w-2xl list-disc space-y-3 pl-5 text-lg marker:text-primary">
              {project.work.map((w) => <li key={w}>{w}</li>)}
            </ul>
            {project.result && <><h2 className="mt-10 text-2xl font-bold">Result</h2><p className="mt-3 rounded-lg bg-accent px-5 py-4 text-lg">{project.result}</p></>}
            <h2 className="mt-10 text-2xl font-bold">Built with</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </Reveal>
          <aside className="panel blueprint flex h-fit justify-center p-8 lg:sticky lg:top-24">
            <FlowStrip steps={project.flow} className="w-48" />
          </aside>
        </article>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
          <Link href={`/work/${next.slug}`} className="text-link">Next: {next.title}</Link>
          <a href="/#contact" className="btn-primary">Book a call</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
