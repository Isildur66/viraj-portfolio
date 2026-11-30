import { site } from "@/content/site";
import { Loader } from "@/components/ui/Loader";
import { Nav } from "@/components/ui/Nav";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { Belief } from "@/components/ui/Belief";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { About } from "@/components/sections/About";
import { Statement } from "@/components/sections/Statement";
import { Experience } from "@/components/sections/Experience";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { AIPrinciples } from "@/components/sections/AIPrinciples";
import { Research } from "@/components/sections/Research";
import { Toolkit } from "@/components/sections/Toolkit";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <div id="top" />
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Statement />
        <Experience />
        <div className="border-t border-line">
          <Belief belief={site.beliefs.workflow} />
        </div>
        <CaseStudies />
        <div className="border-t border-line" />
        <AIPrinciples />
        <div className="border-t border-line" />
        <Research />
        <Belief belief={site.beliefs.poc} />
        <div className="border-t border-line" />
        <Toolkit />
        <div className="border-t border-line" />
        <Beyond />
        <div className="border-t border-line" />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
