"use client";

import { useRef, useEffect, useState } from "react";

export default function ScrollContainer({ children }) {
  const containerRef = useRef(null);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e) => {
      e.preventDefault();
      if (scrolling) return;

      setScrolling(true);

      const sections = Array.from(container.children);
      const scrollTop = container.scrollTop;

      const currentIndex = sections.findIndex(
        (sec) =>
          sec.offsetTop <= scrollTop + 10 &&
          sec.offsetTop + sec.offsetHeight > scrollTop
      );

      let nextIndex = currentIndex + (e.deltaY > 0 ? 1 : -1);
      nextIndex = Math.max(0, Math.min(sections.length - 1, nextIndex));

      sections[nextIndex].scrollIntoView({ behavior: "smooth" });

      setTimeout(() => setScrolling(false), 800);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [scrolling]);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-hidden"
    >
      {children}
    </div>
  );
}