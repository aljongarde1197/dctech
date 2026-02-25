"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative text-center py-12 bg-gray-900 overflow-hidden">
      {/* Neon top glow bar */}
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 blur-2xl opacity-60 -z-10 rounded-t-xl"></div>

      {/* Decorative glow circles */}
      <div className="absolute -top-8 left-1/4 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-10 right-1/3 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full pointer-events-none"></div>

      {/* Footer Text */}
      <p className="font-mono text-white/70 text-sm md:text-base drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
        © {year} DC - Network and Data Solutions. All rights reserved.
      </p>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mt-6">
        {[
          { name: "Twitter", href: "#" },
          { name: "LinkedIn", href: "#" },
          { name: "GitHub", href: "#" },
        ].map((social, idx) => (
          <a
            key={idx}
            href={social.href}
            className="relative font-mono text-white/70 px-2 py-1 rounded-md overflow-hidden transition-all duration-300 hover:text-blue-400"
          >
            {/* Neon hover glow */}
            <span className="absolute inset-0 bg-blue-500/20 opacity-0 hover:opacity-40 transition-opacity duration-300 rounded-md"></span>
            <span className="relative z-10">{social.name}</span>
          </a>
        ))}
      </div>
    </footer>
  );
}