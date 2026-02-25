"use client";

import { useEffect, useState, useRef } from "react";

const sections = [
  { id: "hero", label: "HOME.sys" },
  { id: "services", label: "SERVICES.api" },
  { id: "about", label: "ABOUT.dev" },
  { id: "contact", label: "CONTACT.io" },
];

export default function FloatingNavbar({ sectionRefs }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);

  const GAP = 56; // spacing between dots
  const TOP_OFFSET = 40;

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRefs) return;
      const middle = window.innerHeight / 2;

      const current = sectionRefs.findIndex((ref) => {
        if (!ref.current) return false;
        const rect = ref.current.getBoundingClientRect();
        return rect.top <= middle && rect.bottom >= middle;
      });

      if (current !== -1 && current !== active) setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionRefs, active]);

  // Flowing line animation
  useEffect(() => {
    setIsTransitioning(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsTransitioning(false), 500);
    return () => clearTimeout(timeoutRef.current);
  }, [active]);

  const scrollToSection = (index) => {
    const ref = sectionRefs[index];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-center">

      {/* Toggle button with arrows */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="mb-4 w-10 h-10 flex flex-col justify-center items-center rounded-full bg-blue-600/30 backdrop-blur-md border border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-110 transition-transform duration-300 relative group"
      >
        {/* Up arrow */}
        <span
          className={`block w-2 h-2 border-t-2 border-l-2 border-blue-300 transform rotate-45 transition-all duration-300 ${
            isVisible ? "-translate-y-1 opacity-100" : "translate-y-1 opacity-50"
          } group-hover:opacity-100 animate-pulse`}
        ></span>
        {/* Down arrow */}
        <span
          className={`block w-2 h-2 border-t-2 border-l-2 border-blue-300 transform rotate-45 mt-1 transition-all duration-300 ${
            isVisible ? "translate-y-1 opacity-50" : "-translate-y-1 opacity-100"
          } group-hover:opacity-100 animate-pulse`}
        ></span>
      </button>

      {/* Animated container for dots */}
      <div
        className={`relative w-16 flex flex-col items-center overflow-hidden transition-all duration-500 ease-in-out`}
        style={{
          maxHeight: isVisible ? `${sections.length * GAP + 80}px` : "0px",
        }}
      >
        <div className="relative flex flex-col items-center gap-14 px-4 py-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          {/* Background vertical line */}
          <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[3px] h-[calc(100%-80px)] bg-white/20 rounded-full" />

          {/* Flowing animated line */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-blue-400 to-blue-600 rounded-full transition-all duration-500 ease-in-out ${isTransitioning ? "opacity-100" : "opacity-0"}`}
            style={{
              top: TOP_OFFSET + active * GAP,
              height: GAP,
            }}
          />

          {sections.map((sec, idx) => {
            const isActive = active === idx;

            return (
              <div key={sec.id} className="relative flex flex-col items-center">
                {/* DOT */}
                <button
                  onClick={() => scrollToSection(idx)}
                  className={`relative w-4 h-4 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "bg-blue-500 border-blue-400 scale-125 shadow-lg shadow-blue-500/50"
                      : "bg-white/20 border-white/40 hover:bg-white/50"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full border border-blue-400 animate-ping opacity-40" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tech Tooltips outside container so they are never clipped */}
      {sections.map((sec, idx) => {
        const isActive = active === idx;
        const isHovered = hovered === idx;

        return (
          <span
            key={sec.id}
            className={`absolute -left-38 bottom-[${8 + idx * GAP}px] w-36 text-center px-4 py-2 rounded-lg font-mono text-xs tracking-widest uppercase bg-black/70 backdrop-blur-xl border border-blue-500/20 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all duration-300 ${
              isActive || isHovered
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-4 pointer-events-none"
            }`}
          >
            {sec.label}
          </span>
        );
      })}
    </div>
  );
}