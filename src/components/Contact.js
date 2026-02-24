"use client";

import { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger fade-in when Contact section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // Animate only once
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
      className="min-h-screen md:h-screen flex items-center justify-center px-6 py-12 relative"
    >
      {/* Glowing accent behind the content */}
      <div className="absolute w-3/4 md:w-1/2 h-60 md:h-72 bg-blue-500/10 blur-3xl -z-10 rounded-3xl"></div>

      <div
        className={`text-center max-w-3xl transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-widest mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Contact Us
        </h2>
        <p className="text-base md:text-lg text-white/70 leading-relaxed mb-4">
          Reach out via Facebook or check our contact number below.
        </p>

        {/* Contact buttons with icons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
          {/* Facebook button */}
          <a
            href="https://www.facebook.com/fafa.dee.1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-mono rounded-lg shadow-lg shadow-blue-500/50 hover:scale-105 transition-transform duration-300"
          >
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
          </a>

          {/* Phone number */}
          <div className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white font-mono rounded-lg shadow-lg shadow-blue-500/30">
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