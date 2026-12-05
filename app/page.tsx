import { Navbar } from "@/components/Navbar";
import { MobileBookBar } from "@/components/MobileBookBar";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Hero } from "@/components/sections/Hero";
import { ReleaseTicker } from "@/components/sections/ReleaseTicker";
import { WhatIShip } from "@/components/sections/WhatIShip";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Achievements } from "@/components/sections/Achievements";
import { Trust } from "@/components/sections/Trust";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { HomeStructuredData } from "@/components/StructuredData";

// Order follows the buyer's questions: what do you ship, show me, what does
// it cost, how does it run, can I trust it, who are you.
export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <ScrollProgress />
      <RevealObserver />
      <Navbar />
      <main>
        <Hero />
        <ReleaseTicker />
        <WhatIShip />
        <Projects />
        {/* cv-auto defers layout/paint of below-fold sections until scrolled near */}
        <div className="cv-auto">
          <Services />
        </div>
        <div className="cv-auto">
          <Process />
        </div>
        <div className="cv-auto">
          <Achievements />
        </div>
        <div className="cv-auto">
          <Trust />
        </div>
        <div className="cv-auto">
          <About />
        </div>
        <div className="cv-auto">
          <Skills />
        </div>
        <div className="cv-auto">
          <Experience />
        </div>
        <div className="cv-auto">
          <Faq />
        </div>
        <div className="cv-auto">
          <Contact />
        </div>
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
