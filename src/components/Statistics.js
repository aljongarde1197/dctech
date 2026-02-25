"use client";

import { useState, useEffect, useRef } from "react";

const stats = [
  { value: "150+", label: "Active Pisonet Units" },
  { value: "5000+", label: "Daily WiFi Users" },
  { value: "99.9%", label: "Network Uptime" },
  { value: "10+", label: "Partnered Communities" },
];

export default function Statistics() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      function ([entry]) {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return function () {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen md:h-screen flex flex-col items-center justify-center px-6 py-12 text-white"
    >
      {/* Heading */}
      <h2
        className={`font-mono uppercase tracking-widest text-3xl md:text-5xl mb-16 text-center bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        Statistics
      </h2>

      {/* Stats Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 w-full max-w-6xl transition-opacity duration-1000 delay-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {stats.map(function (stat, index) {
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:scale-105 transition-transform duration-500"
            >
              <h3 className="font-mono uppercase tracking-widest text-4xl md:text-5xl text-blue-400 mb-4">
                {stat.value}
              </h3>

              <p className="font-mono text-sm md:text-base text-white/70 tracking-widest text-center">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}