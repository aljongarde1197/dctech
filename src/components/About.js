"use client";

import { useState, useEffect, useRef } from "react";

export default function About() {
  const [visible, setVisible] = useState(false);
  const [chooseVisible, setChooseVisible] = useState(false);
  const sectionRef = useRef(null);
  const chooseRef = useRef(null);

  // About Us fade-in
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

  // Why Choose Us fade-in
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setChooseVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (chooseRef.current) observer.observe(chooseRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    { title: "Reliable Connectivity", desc: "High-speed and stable internet solutions for homes and businesses." },
    { title: "Innovative Tech", desc: "Modern Pisonet and PisoWIFI systems built with cutting-edge technology." },
    { title: "Expert Team", desc: "Professional support team to ensure seamless network experiences." },
    { title: "Scalable Solutions", desc: "Flexible infrastructure ready to grow with your community or business." },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-white overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/about-bg.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Tech glow accents */}
      <div className="absolute w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full top-20 left-10 pointer-events-none"></div>
      <div className="absolute w-[300px] h-[300px] bg-blue-400/20 blur-[100px] rounded-full bottom-10 right-10 pointer-events-none"></div>

      {/* About Us Card */}
      <div
        className={`relative z-10 max-w-4xl text-center bg-white/5 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-10 md:p-14 shadow-[0_0_60px_rgba(59,130,246,0.2)] transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="font-mono uppercase tracking-widest text-4xl md:text-5xl mb-8 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          About Us
        </h2>

        <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8"></div>

        <p className="font-mono text-base md:text-lg text-white/70 leading-relaxed mb-6">
          We are a professional internet solutions provider committed to delivering reliable,
          high-speed connectivity for homes, businesses, and public WiFi environments.
        </p>

        <p className="font-mono text-sm md:text-base text-white/60 leading-relaxed">
          Our expertise includes modern networking infrastructure, Pisonet systems, and
          PisoWIFI vending technologies — engineered with precision, innovation, and
          long-term scalability in mind.
        </p>
      </div>

      {/* ============================= */}
      {/* WHY CHOOSE US SECTION */}
      {/* ============================= */}
      <div
        ref={chooseRef}
        className={`mt-20 w-full max-w-6xl transition-all duration-1000 ${
          chooseVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h3 className="text-3xl md:text-4xl font-mono uppercase tracking-widest mb-12 text-center bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Why Choose Us
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-3xl p-6 md:p-8 shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:scale-105 transition-transform duration-500"
            >
              <h4 className="font-mono uppercase tracking-widest text-xl md:text-2xl text-blue-400 mb-4 text-center">
                {feature.title}
              </h4>
              <p className="font-mono text-sm md:text-base text-white/70 text-center leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}