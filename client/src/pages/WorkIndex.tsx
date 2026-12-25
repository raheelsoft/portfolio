import Footer from "@/components/site/Footer";
import Nav from "@/components/site/Nav";
import { Filter, Ledger } from "@/components/site/Work";
import { useEffect, useState } from "react";

export default function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return (
    <>
      <Nav />
      <main className="container py-12 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Case studies</h1>
        <p className="mb-10 mt-3 text-lg text-muted-foreground">Every project, with what was done and what it was built with.</p>
        <Ledger filter={filter} setFilter={setFilter} expanded />
      </main>
      <Footer />
    </>
  );
}
