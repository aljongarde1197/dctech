"use client";

import { useRef } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import FloatingNavbar from "@/components/FloatingNavbar";  // Add the import

export default function HomePage() {
  // Create refs for sections
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  // Create the sectionRefs array that contains all the section references
  const sectionRefs = [heroRef, servicesRef, aboutRef, contactRef];

  return (
    <>
      {/* Render Navbar and FloatingNavbar */}
      <Navbar sectionRefs={sectionRefs} />
      <FloatingNavbar sectionRefs={sectionRefs} /> {/* Re-add FloatingNavbar */}

      {/* Add all sections with their respective refs */}
      <div ref={heroRef}>
        <Hero />
      </div>
      <div ref={servicesRef}>
        <Services />
      </div>
      <div ref={aboutRef}>
        <About />
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
    </>
  );
}