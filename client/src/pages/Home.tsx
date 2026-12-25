import { About, Background, ProofBand } from "@/components/site/About";
import { Experience, OpenTo, Services, Stack } from "@/components/site/Career";
import Contact, { Closing, WhatsappButton } from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { Hero, Proof } from "@/components/site/Hero";
import Nav from "@/components/site/Nav";
import Work, { Filter } from "@/components/site/Work";
import { useEffect, useState } from "react";

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");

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
        <OpenTo />
        <Proof onPick={setFilter} />
        <Work filter={filter} setFilter={setFilter} />
        <Services />
        <ProofBand />
        <About />
        <Stack />
        <Experience />
        <Background />
        <Contact />
        <Closing />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}
