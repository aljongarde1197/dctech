"use client";

import { useState, useEffect, useRef } from "react";

const services = [
  {
    title: "Pisonet",
    desc: "Modern coin-operated computer stations for internet access, education, and entertainment.",
    image: "/services/pisonet.png",
  },
  {
    title: "PisoWIFI Vendo Machine",
    desc: "Smart WiFi vending machines with remote monitoring, payment options, and secure authentication.",
    image: "/services/pisowifi.png",
  },
  {
    title: "Internet Provider",
    desc: "High-speed fiber and wireless connectivity solutions for homes and businesses.",
    image: "/services/internet.png",
  },
];

export default function Services() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger animation when section enters viewport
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
      className="min-h-screen md:h-screen flex flex-col items-center justify-center px-6 py-12 text-white"
    >
      <h2
        className={`font-mono uppercase tracking-widest text-3xl md:text-5xl mb-16 text-center bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        Core Services
      </h2>

      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full max-w-6xl transition-opacity duration-1000 delay-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {services.map((service, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center bg-white/5 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-6 md:p-8 shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:scale-105 transition-transform duration-500"
          >
            <div className="w-3/4 md:w-full flex justify-center items-center mb-6 relative">
              <div className="absolute w-full h-60 md:h-72 rounded-3xl bg-blue-500/10 blur-2xl -z-10"></div>
              <img
                src={service.image}
                alt={service.title}
                className="w-3/4 md:w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              />
            </div>

            <h3 className="font-mono uppercase tracking-widest text-xl md:text-2xl text-blue-400 mb-4 text-center">
              {service.title}
            </h3>
            <p className="font-mono text-sm md:text-base text-white/70 leading-relaxed text-center">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}