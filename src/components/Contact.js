"use client";

import { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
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
      id="contact"
      className="relative min-h-screen flex items-center justify-center px-6 py-20 text-white overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/contact-bg.png')" }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Tech glow accents */}
      <div className="absolute w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full top-10 left-10 pointer-events-none"></div>
      <div className="absolute w-[300px] h-[300px] bg-blue-400/20 blur-[100px] rounded-full bottom-10 right-10 pointer-events-none"></div>

      {/* Glass Card */}
      <div
        className={`relative z-10 text-center max-w-3xl bg-white/5 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-10 md:p-14 shadow-[0_0_60px_rgba(59,130,246,0.2)] transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        {/* Heading */}
        <h2 className="font-mono uppercase tracking-widest text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Contact Us
        </h2>

        {/* Divider */}
        <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8"></div>

        {/* Description */}
        <p className="font-mono text-base md:text-lg text-white/70 leading-relaxed mb-8">
          Reach out via Facebook or contact us directly. Our team is ready to
          assist you with professional networking and connectivity solutions.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">

          {/* Facebook */}
          <a
            href="https://www.facebook.com/fafa.dee.1"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-2 px-8 py-3 font-mono uppercase tracking-widest text-sm border border-blue-500/40 text-blue-400 rounded-xl backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:text-white hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              {/* Facebook Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.987h-2.54v-2.892h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.892h-2.33v6.987C18.343 21.128 22 16.991 22 12z"/>
              </svg>
              FB Darwin Cruda
            </span>

            {/* Glow overlay */}
            <span className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          </a>

          {/* Phone */}
          <div className="group relative flex items-center justify-center gap-2 px-8 py-3 font-mono uppercase tracking-widest text-sm border border-blue-500/30 text-white/80 rounded-xl backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:text-white hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]">
            {/* Phone Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h2a2 2 0 012 2v0a2 2 0 01-2 2H5a2 2 0 01-2-2v0zM7 7v1a10 10 0 0010 10h1a2 2 0 002-2v-2a2 2 0 00-2-2h-1a10 10 0 00-10-10V7z"
              />
            </svg>
            0930 814 7143
          </div>
        </div>
      </div>
    </section>
  );
}