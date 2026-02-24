"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar({ sectionRefs }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false); // Track navbar visibility on load
  const [activeSection, setActiveSection] = useState(null); // Track active section

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Check if sectionRefs is defined and not empty
      if (!sectionRefs || sectionRefs.length === 0) return;

      const middle = window.innerHeight / 2;

      const current = sectionRefs.findIndex((ref) => {
        if (!ref.current) return false;
        const rect = ref.current.getBoundingClientRect();
        return rect.top <= middle && rect.bottom >= middle;
      });

      if (current !== -1 && current !== activeSection) setActiveSection(current);
    };

    // Trigger animation on load
    const timer = setTimeout(() => setVisible(true), 200); // Delay the appearance
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeSection, sectionRefs]);

  const scrollToSection = (index) => {
    if (!sectionRefs || sectionRefs.length <= index) return; // Safeguard against invalid index
    const ref = sectionRefs[index];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.15)]"
          : "bg-transparent"
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[-100%]"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center space-x-3">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-14 w-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-transform duration-300 hover:scale-105"
            />
            <span className="hidden sm:block font-mono uppercase tracking-widest text-sm text-blue-400">
              DC NETWORK & DATA SOLUTION {/* Ensure uppercase is retained */}
            </span>
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-10 font-mono text-sm uppercase tracking-widest text-white">
          {["Home", "Services", "About", "Contact"].map((item, idx) => (
            <li key={item} className="relative group">
              <button
                onClick={() => scrollToSection(idx)} // Scroll to the section on click
                className={`transition-colors duration-300 hover:text-blue-400 ${
                  activeSection === idx ? "text-blue-400" : "text-white"
                }`}
              >
                {item}
              </button>

              {/* Animated underline */}
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full" />
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-3xl font-mono transition-transform duration-300 hover:scale-110"
          >
            {menuOpen ? "×" : "≡"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/90 backdrop-blur-xl border-t border-blue-500/20 px-6 py-6 space-y-6 font-mono uppercase tracking-widest text-sm text-white">
          {["Home", "Services", "About", "Contact"].map((item, idx) => (
            <button
              key={item}
              onClick={() => {
                scrollToSection(idx);
                setMenuOpen(false); // Close mobile menu after click
              }}
              className={`block transition-colors duration-300 hover:text-blue-400 ${
                activeSection === idx ? "text-blue-400" : "text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}