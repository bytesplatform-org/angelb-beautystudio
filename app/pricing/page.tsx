import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "../components/booking-form";
import { Clip, Reveal, SmoothScroll } from "../components/motion";
import { SiteHeader } from "../components/site-header";
import {
  EMAIL,
  INSTAGRAM,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE,
  WHATSAPP,
  WHATSAPP_BRAIDS,
  braidBasics,
  braidStyles,
  hours,
  menu,
} from "../data";

export const metadata: Metadata = {
  title: "Pricing · AngelB Beauty Studio · Braids in Arlington, TX",
  description:
    "Angel's full price list: knotless, box, stitch, boho, Fulani and Senegalese braids, plus hair, skincare, nails and body care in Arlington, Texas.",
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
  return (
    <section id="braids-menu" className="scroll-mt-36 bg-paper">
      <Reveal className="mx-auto max-w-[1320px] px-6 py-24 md:px-[6vw] md:py-32" threshold={0.1}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="caps text-[clamp(56px,7vw,120px)] leading-[0.86]">
            <span className="r-line">
              <span style={v({ "--i": 0 })}>Braids</span>
            </span>
          </h2>
          <p className="r max-w-sm text-[17px] leading-[1.7] text-ash" style={v({ "--i": 1 })}>
            What Angel does most. Every style is consulted, braided by hand and finished with
            aftercare tips.
          </p>
        </div>

        {/* The three core styles, set large */}
        <ul className="r mt-14 border-t border-char/15" style={v({ "--i": 2 })}>
          {braidBasics.map(([name, price]) => (
            <li key={name} className="flex items-baseline gap-4 border-b border-char/15 py-6">
              <span className="caps text-[clamp(28px,3vw,44px)]">{name}</span>
              <span aria-hidden className="mx-2 flex-1 -translate-y-2 border-b border-dotted border-char/30" />
              <span className="caps text-[clamp(28px,3vw,44px)] tabular-nums">{price}</span>
            </li>
          ))}
        </ul>

        {/* A braid clip beside the four tiered styles */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="r md:col-span-2 lg:col-span-1 lg:row-span-2" style={v({ "--i": 0 })}>
            <Clip
              id="5EWKW492NJGF5CWYCWHQ7N4NM8"
              label="Boho braids by Angel"
              position="center 30%"
              className="aspect-[4/5] rounded-t-[999px] rounded-b-2xl lg:aspect-auto lg:h-full lg:min-h-[560px]"
            />
          </div>
          {braidStyles
            .filter((b) => b.tiers)
            .map((b, i) => (
              <article
                key={b.name}
                className="r flex flex-col rounded-2xl border border-char/10 bg-ivory p-7 md:p-8"
                style={v({ "--i": i + 1 })}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="caps text-[30px] leading-none">{b.name}</h3>
                  <p className="text-right text-sm text-ash">
                    from
                    <span className="caps mt-1 block text-[30px] leading-none text-char tabular-nums">{b.from}</span>
                  </p>
                </div>
                <ul className="mt-auto pt-10">
                  {b.tiers!.map(([tier, price]) => (
                    <li key={tier} className="flex items-baseline border-t border-char/10 py-3 text-base">
                      <span>{tier}</span>
                      <span aria-hidden className="mx-3 flex-1 -translate-y-1 border-b border-dotted border-char/25" />
                      <span className="font-medium tabular-nums">{price}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
        </div>

        <div className="r mt-12 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 3 })}>
          <a
            href={WHATSAPP_BRAIDS}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
          >
            Book your braids
            <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </a>
          <Link href="/#braids" className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char">
            See Angel’s braid work
          </Link>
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

/* ---------- Book + footer ---------- */

function BookBand() {
  return (
    <section className="rounded-t-[32px] bg-night text-ivory">
      <Reveal className="mx-auto max-w-[1320px] px-6 pt-24 md:px-[6vw] md:pt-32" threshold={0.15}>
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <h2 className="caps text-[clamp(48px,6vw,104px)]">
              {["Ready to", "book?"].map((line, i) => (
                <span key={line} className="r-line">
                  <span style={v({ "--i": i })}>{line}</span>
                </span>
              ))}
            </h2>
            <p className="r mt-6 max-w-md text-[17px] leading-[1.7] text-ivory/70" style={v({ "--i": 2 })}>
              Message Angel with the style you want and a time that suits you.
            </p>
            <div className="r mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 3 })}>
              <a
                href={WHATSAPP}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-camel px-8 text-[15px] font-medium text-char transition-[background-color,transform] duration-200 ease-soft hover:bg-ivory active:scale-[0.98]"
              >
                Message on WhatsApp
                <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
              </a>
              <a href={PHONE_TEL} className="text-lg tabular-nums transition-colors hover:text-camel">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="r" style={v({ "--i": 2 })}>
            <p className="label text-ivory/50">Hours</p>
            <table className="mt-3 w-full">
              <tbody>
                {hours.map(([day, time]) => (
                  <tr key={day} className="border-b border-ivory/10">
                    <td className="py-2 pr-6 text-ivory/70">{day}</td>
                    <td className="py-2 text-right tabular-nums">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/10 pt-10 pb-12 text-sm text-ivory/55">
          <p>© 2026 AngelB Beauty Studio · Arlington, Texas</p>
          <div className="flex flex-wrap gap-6">
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ivory">
              {EMAIL}
            </a>
            <a href={INSTAGRAM} className="transition-colors hover:text-ivory">
              Instagram
            </a>
            <a href={`${SITE}/legal/terms`} className="transition-colors hover:text-ivory">
              Terms
            </a>
            <a href={`${SITE}/legal/privacy`} className="transition-colors hover:text-ivory">
              Privacy
            </a>
          </div>
        </footer>
      </Reveal>
    </section>
  );
}
