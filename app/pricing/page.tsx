import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "../components/booking-form";
import { BookBand } from "../components/book-band";
import { Reveal, SmoothScroll } from "../components/motion";
import { BraidPriceList } from "../components/braid-menu";
import { braidServices } from "../braids";
import { SiteHeader } from "../components/site-header";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_BRAIDS, menu } from "../data";

export const metadata: Metadata = {
  title: "Pricing · AngelB Beauty Studio · Braids in Arlington, TX",
  description:
    "Angel's full price list: 22 braiding styles including knotless, miracle knotless, boho, stitch, box and Bora braids, plus hair, skincare, nails and body care in Arlington, Texas.",
};

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const jump = [
  ["Braids", "#braids-menu"],
  ...menu.map((m) => [m.group, `#${m.id}`]),
];

export default function PricingPage() {
  return (
    // No intro curtain here, so the header animates in straight away
    <div style={v({ "--d": "0.1s" })}>
      <SmoothScroll />
      <SiteHeader phone={PHONE_DISPLAY} phoneHref={PHONE_TEL} />
      <main className="bg-ivory">
        <Intro />
        <JumpBar />
        <BraidsMenu />
        <OtherMenus />
        <BookBand />
      </main>
    </div>
  );
}

/* ---------- Page heading ---------- */

function Intro() {
  return (
    <Reveal as="header" className="mx-auto grid max-w-[1320px] items-end gap-10 px-6 pt-36 pb-16 md:grid-cols-[1.2fr_1fr] md:px-[6vw] md:pt-44 md:pb-20">
      <h1 className="caps text-[clamp(80px,13vw,220px)] leading-[0.82]">
        <span className="r-line">
          <span style={v({ "--i": 0 })}>Pricing</span>
        </span>
      </h1>
      <div className="r md:pb-4" style={v({ "--i": 1 })}>
        <p className="caps text-[clamp(18px,1.6vw,26px)] md:whitespace-nowrap">Look good · Feel good · Be you</p>
        <p className="mt-4 max-w-md text-[17px] leading-[1.7] text-ash">
          Angel’s full menu, braids first. A + means a starting price; Angel confirms your total
          when you book.
        </p>
      </div>
    </Reveal>
  );
}

/* ---------- Sticky category links ---------- */

function JumpBar() {
  return (
    <nav
      aria-label="Price categories"
      className="sticky top-20 z-30 border-y border-char/10 bg-ivory/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[1320px] gap-8 overflow-x-auto px-6 py-4 text-[15px] whitespace-nowrap md:px-[6vw] [&::-webkit-scrollbar]:hidden">
        {jump.map(([label, href], i) => (
          <a
            key={href}
            href={href}
            className={`transition-colors duration-150 ease-soft hover:text-char ${i === 0 ? "font-medium text-char" : "text-ash"}`}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ---------- Braids: the headline of the menu ---------- */

function BraidsMenu() {
  const half = Math.ceil(braidServices.length / 2);
  return (
    <section id="braids-menu" className="scroll-mt-36 bg-paper">
      <Reveal className="mx-auto max-w-[1320px] px-6 py-24 md:px-[6vw] md:py-32" threshold={0.05}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="caps text-[clamp(56px,7vw,120px)] leading-[0.86]">
            <span className="r-line">
              <span style={v({ "--i": 0 })}>Braids</span>
            </span>
          </h2>
          <p className="r max-w-sm text-[17px] leading-[1.7] text-ash" style={v({ "--i": 1 })}>
            {braidServices.length} styles, with how long each takes and the deposit to book.
          </p>
        </div>

        <div className="r mt-14 grid gap-x-16 md:grid-cols-2" style={v({ "--i": 2 })}>
          <BraidPriceList items={braidServices.slice(0, half)} />
          <BraidPriceList items={braidServices.slice(half)} />
        </div>

        <div className="r mt-12 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 3 })}>
          <Link
            href="/services/braiding"
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
          >
            Every style with photos and details
            <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </Link>
          <a
            href={WHATSAPP_BRAIDS}
            className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char"
          >
            Book your braids
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Hair, skincare, nails, body care ---------- */

function OtherMenus() {
  return (
    <section className="bg-ivory">
      <Reveal className="mx-auto grid max-w-[1320px] gap-x-16 gap-y-20 px-6 py-24 md:grid-cols-2 md:px-[6vw] md:py-32" threshold={0.08}>
        {menu.map((m, i) => (
          <div key={m.id} id={m.id} className="r scroll-mt-40" style={v({ "--i": i })}>
            <h2 className="caps border-b border-char/25 pb-4 text-[clamp(36px,3.6vw,56px)]">{m.group}</h2>
            <ul className="mt-2">
              {m.items.map(([name, price]) => (
                <li key={name} className="flex items-baseline py-3 text-[17px]">
                  <span>{name}</span>
                  <span aria-hidden className="mx-3 flex-1 -translate-y-1 border-b border-dotted border-char/30" />
                  <span className="font-medium tabular-nums">{price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
