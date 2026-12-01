"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { servicePages } from "../data";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const underline =
  "relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-soft hover:after:scale-x-100";

function ServicesMenu() {
  return (
    <div className="group relative">
      <Link href="/#services" className={`${underline} inline-flex items-center gap-1.5`} aria-haspopup="true">
        Services
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden
          className="transition-transform duration-200 ease-soft group-hover:rotate-180 group-focus-within:rotate-180"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
      {/* Opens on hover and on keyboard focus; the top padding bridges the gap so it stays open */}
      <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-200 ease-soft group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="w-64 translate-y-1 rounded-2xl border border-char/10 bg-paper p-2 shadow-[0_16px_40px_rgb(31_30_28/0.12)] transition-transform duration-200 ease-soft group-hover:translate-y-0 group-focus-within:translate-y-0">
          {servicePages.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                prefetch={false}
                className="flex items-center justify-between rounded-[10px] px-4 py-2.5 text-[15px] transition-colors duration-150 ease-soft hover:bg-ivory focus-visible:bg-ivory"
              >
                {s.name}
                <span aria-hidden className="text-ash">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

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
        <Link href="/#top" className="hero-in flex items-center" style={v({ "--i": 0 })}>
          <Image
            src="/media/logo.webp"
            alt="AngelB Beauty Studio"
            width={44}
            height={44}
            className="size-11 rounded-full"
            priority
          />
        </Link>
        <nav aria-label="Main" className="hero-in hidden items-center gap-10 text-[15px] md:flex" style={v({ "--i": 1 })}>
          <Link href="/#top" className={underline}>
            Home
          </Link>
          <Link href="/#braids" className={underline}>
            Braids
          </Link>
          <ServicesMenu />
          <Link href="/pricing" className={underline}>
            Pricing
          </Link>
          <Link href="/#book" className={underline}>
            Book
          </Link>
        </nav>
        <a href={phoneHref} className="hero-in text-[15px] tabular-nums" style={v({ "--i": 2 })}>
          {phone}
        </a>
      </div>
    </header>
  );
}
