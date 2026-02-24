"use client";

import { useState, useEffect, useRef } from "react";

export default function About() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger fade-in when About section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // Trigger once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen md:h-screen flex items-center justify-center px-6 py-12 relative"
    >
      {/* Optional glowing accent behind the text */}
      <div className="absolute w-3/4 md:w-1/2 h-60 md:h-72 bg-blue-500/10 blur-3xl -z-10 rounded-3xl"></div>

      <div
        className={`text-center max-w-3xl transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-widest mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          About Us
        </h2>
        <p className="text-base md:text-lg text-white/70 leading-relaxed mb-4">
          We are a professional internet solutions provider committed to delivering reliable,
          high-speed services for homes, businesses, and public WiFi solutions.
        </p>
        <p className="text-sm md:text-base text-white/60 leading-relaxed">
          Our team specializes in modern networking solutions, Pisonet stations, and PisoWIFI
          vending machines, combining innovation with efficiency to keep you connected.
        </p>
      </div>
    </section>
  );
}