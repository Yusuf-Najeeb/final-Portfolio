"use client";

import { useEffect, useState } from "react";
import About from "../components/About";
import BackToTop from "../components/BackToTop";
import Contact from "../components/Contact";
import Expertise from "../components/Expertise";
import Footer from "../components/Footer";
import Growth from "../components/Growth";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Work from "../components/Work";
import Writing from "../components/Writing";
import DigitalTwinModal from "../components/DigitalTwinModal";
import DigitalTwinLauncher from "../components/DigitalTwinLauncher";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <Header scrolled={scrolled} />
      <Hero />
      <About />
      <Expertise />
      <Work />
      <Growth />
      <Writing />
      <Contact />
      <Footer />
      <div className={`floating-tools ${scrolled ? "has-top-button" : ""}`}>
        <DigitalTwinLauncher onOpen={() => setTwinOpen(true)} />
        <BackToTop visible={scrolled} />
      </div>
      <DigitalTwinModal open={twinOpen} onClose={() => setTwinOpen(false)} />
    </main>
  );
}
