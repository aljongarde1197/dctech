"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 relative text-center py-8">
      {/* Glowing accent behind footer */}
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-400 to-blue-600 blur-xl opacity-50 -z-10 rounded-t-xl"></div>

      <p className="font-mono text-white/70">
        © {year} DC - Network and Data Solutions. All rights reserved.
      </p>

      {/* Optional social links */}
      <div className="flex justify-center gap-6 mt-4">
        <a
          href="#"
          className="text-white/70 hover:text-blue-400 transition-colors duration-300"
        >
          Twitter
        </a>
        <a
          href="#"
          className="text-white/70 hover:text-blue-400 transition-colors duration-300"
        >
          LinkedIn
        </a>
        <a
          href="#"
          className="text-white/70 hover:text-blue-400 transition-colors duration-300"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}