"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen md:h-screen flex flex-col items-center justify-center text-center text-white px-6">

      {/* Subtle background glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* MAIN TITLE */}
      <h1
        className={`
          font-mono uppercase tracking-widest
          text-4xl md:text-6xl
          mb-6
          bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent
          drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]
          transition-all duration-1000
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
      >
        Network & Data Solution
      </h1>

      {/* SUBTITLE */}
      <p
        className={`
          font-mono uppercase tracking-[0.3em]
          text-sm md:text-lg
          text-blue-300
          mb-4
          transition-all duration-1000 delay-200
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
      >
        Reliable Internet Provider
      </p>

      {/* SMALL DESCRIPTION */}
      <p
        className={`
          font-mono text-xs md:text-sm tracking-widest
          text-white/60
          mb-10
          transition-all duration-1000 delay-400
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
      >
        High-Speed Internet Services · PisoWIFI Stations
      </p>

      {/* TECH BUTTON */}
      <a
        href="/about"
        className={`
          relative px-10 py-3
          font-mono uppercase tracking-widest text-sm
          border border-blue-500/40
          text-blue-400
          backdrop-blur-md
          transition-all duration-500
          overflow-hidden
          ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}
          hover:text-white hover:border-blue-400
        `}
      >
        <span className="relative z-10">Initialize</span>

        {/* Animated glow layer */}
        <span className="absolute inset-0 bg-blue-600/10 opacity-0 hover:opacity-100 transition-opacity duration-500" />
      </a>
    </section>
  );
}