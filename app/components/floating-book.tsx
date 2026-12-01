"use client";

import { useEffect, useState } from "react";

/** "Book with Angel" pill that steps aside once the booking section is on screen. */
export function FloatingBook() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("book");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.05 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href="#book"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-5 bottom-5 z-50 inline-flex h-12 items-center gap-2 rounded-full border border-ivory/15 bg-char px-6 text-sm text-ivory shadow-[0_12px_32px_rgba(31,30,28,0.25)] transition-[background-color,transform,opacity] duration-300 ease-soft hover:bg-night active:scale-[0.97] md:right-8 md:bottom-8 ${
        hidden ? "pointer-events-none translate-y-3 opacity-0" : ""
      }`}
    >
      Book with Angel
    </a>
  );
}
