import { About } from "@/components/site/About";
import { Experience, Services, Stack } from "@/components/site/Career";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { Hero, Proof } from "@/components/site/Hero";
import Nav from "@/components/site/Nav";
import Work from "@/components/site/Work";
import { useEffect } from "react";

export default function Home() {
  // Arriving from a case study with "/#section" in the address.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Skip to work</a>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Work />
        <Services />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
