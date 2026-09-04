import About from "@/components/About";
import AppointmentBooking from "@/components/AppointmentBooking";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Project from "@/components/Project";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import VideoIntro from "@/components/VideoIntro";
import { useActiveSection } from "@/hooks/useActiveSection";
import { usePortfolio } from "@/hooks/usePortfolioData";

export default function Home() {
  const {
    personalInfo,
    experience,
    skills,
    projects,
    education,
    socialLinks,
    services,
    certificates,
  } = usePortfolio();
  const activeSection = useActiveSection();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only left-4 top-4 z-[60] rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>

      {personalInfo && (
        <Navbar activeSection={activeSection} personalInfo={personalInfo} />
      )}

      <main id="main">
        {personalInfo && <Hero socialLinks={socialLinks} personalInfo={personalInfo} />}
        {personalInfo?.summary && <About summary={personalInfo.summary} />}
        <Services services={services} />
        {experience?.length > 0 && <Experience experience={experience} />}
        {skills?.length > 0 && <Skills skills={skills} />}
        {projects?.length > 0 && <Project projects={projects} />}
        {education?.length > 0 && <Education education={education} />}
        {certificates && certificates.length > 0 && (
          <Certificates certificates={certificates} />
        )}
        {personalInfo && <Contact socialLinks={socialLinks} personalInfo={personalInfo} />}
        <AppointmentBooking />
      </main>

      {personalInfo?.youtubeVideoUrl && (
        <VideoIntro
          youtubeUrl={personalInfo.youtubeVideoUrl}
          title={`Meet ${personalInfo.name}`}
        />
      )}

      {socialLinks?.length > 0 && personalInfo && (
        <Footer socialLinks={socialLinks} personalInfo={personalInfo} />
      )}
    </div>
  );
}
