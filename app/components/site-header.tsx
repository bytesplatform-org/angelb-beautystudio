"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { INSTAGRAM, TIKTOK, WHATSAPP, servicePages } from "../data";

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
                <span aria-hidden className="text-ash">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const mobileLinks: [string, string][] = [
  ["Home", "/#top"],
  ["Braids", "/#braids"],
  ["Pricing", "/pricing"],
  ["Results", "/results"],
  ["Book", "/#book"],
];

/** Phone menu: full-screen panel with the same links as the desktop navigation. */
function MobileMenu({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // Unique per copy: Next keeps the previous page mounted (hidden) for instant back navigation
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Rendered into <body>: the header's blur would otherwise trap a fixed panel inside it
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const close = () => setOpen(false);
  const item = "caps block py-3 text-[40px] leading-none";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={panelId}
        className="grid size-11 place-items-center rounded-full border border-char/15 bg-paper/70 transition-colors duration-150 ease-soft active:bg-ivory md:hidden"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M4 8h16M4 16h16" strokeLinecap="round" />
        </svg>
      </button>

      {mounted &&
        createPortal(
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper px-6 pb-10 transition-[opacity,transform,visibility] duration-300 ease-soft md:hidden ${
              open ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
            }`}
          >
            <div className="flex h-20 shrink-0 items-center justify-between">
              <Link href="/#top" onClick={close} className="flex items-center">
                <Image
                  src="/media/logo.webp"
                  alt="AngelB Beauty Studio"
                  width={44}
                  height={44}
                  className="size-11 rounded-full"
                />
              </Link>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full border border-char/15 transition-colors duration-150 ease-soft active:bg-ivory"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 border-t border-char/10">
              <ul>
                {mobileLinks.slice(0, 2).map(([label, href]) => (
                  <li key={href} className="border-b border-char/10">
                    <Link href={href} onClick={close} className={item}>
                      {label}
                    </Link>
                  </li>
                ))}
                <li className="border-b border-char/10">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((o) => !o)}
                    aria-expanded={servicesOpen}
                    className={`${item} flex w-full items-center justify-between text-left`}
                  >
                    Services
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden
                      className={`transition-transform duration-200 ease-soft ${servicesOpen ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-soft ${
                      servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <ul className="overflow-hidden">
                      {servicePages.map((sp) => (
                        <li key={sp.href}>
                          <Link
                            href={sp.href}
                            onClick={close}
                            className="flex items-center justify-between py-2.5 text-[17px] text-ash active:text-char"
                          >
                            {sp.name}
                            <span aria-hidden>→</span>
                          </Link>
                        </li>
                      ))}
                      <li className="h-3" />
                    </ul>
                  </div>
                </li>
                {mobileLinks.slice(2).map(([label, href]) => (
                  <li key={href} className="border-b border-char/10">
                    <Link href={href} onClick={close} className={item}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto pt-10">
              <a
                href={WHATSAPP}
                className="flex h-14 items-center justify-center rounded-full bg-char text-[15px] font-medium text-ivory active:bg-night"
              >
                Message on WhatsApp
              </a>
              <div className="mt-6 flex items-center justify-between text-[15px] text-ash">
                <a href={phoneHref} className="tabular-nums text-char">
                  {phone}
                </a>
                <div className="flex gap-5">
                  <a href={INSTAGRAM}>Instagram</a>
                  <a href={TIKTOK}>TikTok</a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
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
      <div className="flex h-20 items-center justify-between px-6 md:px-[6vw]">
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
        <nav
          aria-label="Main"
          className="hero-in hidden items-center gap-10 text-[15px] md:flex"
          style={v({ "--i": 1 })}
        >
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
          <Link href="/results" className={underline}>
            Results
          </Link>
          <Link href="/#book" className={underline}>
            Book
          </Link>
        </nav>
        <div className="hero-in flex items-center gap-4" style={v({ "--i": 2 })}>
          <a href={phoneHref} className="hidden text-[15px] tabular-nums md:inline">
            {phone}
          </a>
          <MobileMenu phone={phone} phoneHref={phoneHref} />
        </div>
      </div>
    </header>
  );
}
