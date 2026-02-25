"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { value: "150+", label: "Pisonet Units" },
    { value: "5000+", label: "Daily Users" },
    { value: "99.9%", label: "Uptime" },
    { value: "10+", label: "Communities" },
  ];

  return (
    <section
      className="relative py-24 md:py-32 flex flex-col items-center justify-center text-center text-white px-6 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Background glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* LOGO */}
        <div
          className={`mb-8 transition-all duration-1000 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <Image
            src="/logo.png"
            alt="Company Logo"
            width={180}
            height={180}
            priority
            className="drop-shadow-[0_0_25px_rgba(59,130,246,0.6)]"
          />
        </div>

        {/* TITLE */}
        <h1
          className={`font-mono uppercase tracking-widest text-4xl md:text-6xl mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Network & Data Solution
        </h1>

        {/* SUBTITLE */}
        <p
          className={`font-mono uppercase tracking-[0.3em] text-sm md:text-lg text-blue-300 mb-4 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Reliable Internet Provider
        </p>

        {/* DESCRIPTION */}
        <p
          className={`font-mono text-xs md:text-sm tracking-widest text-white/60 mb-16 transition-all duration-1000 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          High-Speed Internet Services · PisoWIFI Stations
        </p>

        {/* BUTTON */}
        <a
          href="/about"
          className={`relative px-10 py-3 font-mono uppercase tracking-widest text-sm border border-blue-500/40 text-blue-400 backdrop-blur-md transition-all duration-500 overflow-hidden hover:text-white hover:border-blue-400 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <span className="relative z-10">Initialize</span>
          <span className="absolute inset-0 bg-blue-600/10 opacity-0 hover:opacity-100 transition-opacity duration-500" />
        </a>
      </div>

      {/* STATISTICS */}
      <div
        className={`relative z-10 mt-20 w-full max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-6 px-4 transition-opacity duration-1000 delay-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center justify-center bg-white/5 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]"
          >
            <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/40 via-transparent to-blue-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10 flex flex-col items-center">
              <h3 className="font-mono uppercase tracking-widest text-2xl md:text-3xl text-blue-400 mb-2 transition-all duration-500 group-hover:scale-110 group-hover:text-blue-300">
                {stat.value}
              </h3>
              <p className="font-mono text-xs md:text-sm tracking-widest text-white/70 text-center transition-colors duration-500 group-hover:text-white/90">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}