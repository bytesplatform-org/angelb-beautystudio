"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const links = [
  ["Braids", "#braids"],
  ["Services", "#services"],
  ["Prices", "#prices"],
  ["Book", "#book"],
];

/** Fixed navigation: clear over the hero, a light bar once the page scrolls. */
export function SiteHeader({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-soft ${
        scrolled
          ? "bg-paper/95 shadow-[0_1px_0_rgb(44_44_44/0.08),0_8px_24px_rgb(31_30_28/0.06)] backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div
        className="flex h-20 items-center justify-between px-6 md:px-[6vw]"
      >
        <a href="#top" className="hero-in flex items-center" style={v({ "--i": 0 })}>
          <Image
            src="/media/logo.webp"
            alt="AngelB Beauty Studio"
            width={44}
            height={44}
            className="size-11 rounded-full"
            priority
          />
        </a>
        <nav aria-label="Main" className="hero-in hidden gap-10 text-[15px] md:flex" style={v({ "--i": 1 })}>
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-soft hover:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>
        <a href={phoneHref} className="hero-in text-[15px] tabular-nums" style={v({ "--i": 2 })}>
          {phone}
        </a>
      </div>
    </header>
  );
}
