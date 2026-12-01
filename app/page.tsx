import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BookingForm, Arrow } from "./components/booking-form";
import { Clip, Reveal, Scene, SmoothScroll } from "./components/motion";
import { SiteHeader } from "./components/site-header";
import { BraidShowcase } from "./components/braid-showcase";
import {
  EMAIL,
  INSTAGRAM,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE,
  WHATSAPP,
  WHATSAPP_BRAIDS,
  bookable,
  braidClips,
  braidSteps,
  braidStyles,
  hours,
  prices,
  services,
} from "./data";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Letters({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} style={v({ "--i": i + from })}>
          {c === " " ? " " : c}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Intro />
      <SiteHeader phone={PHONE_DISPLAY} phoneHref={PHONE_TEL} />
      <main>
        <Hero />
        <Braids />
        <About />
        <Marquee />
        <Services />
        <Prices />
        <Book />
      </main>
      <a
        href="#book"
        className="fixed right-5 bottom-5 z-50 inline-flex h-12 items-center gap-2 rounded-full border border-ivory/15 bg-char px-6 text-sm text-ivory shadow-[0_12px_32px_rgba(31,30,28,0.25)] transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.97] md:right-8 md:bottom-8"
      >
        Book with Angel
      </a>
    </>
  );
}

/* ---------- Intro curtain ---------- */

function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="flex flex-col items-center gap-4">
        <p className="intro-word caps text-[clamp(56px,9vw,120px)]">
          <Letters text="AngelB" />
        </p>
        <p className="label text-ivory/50" style={{ animation: "fade 0.8s 0.5s both" }}>
          Beauty studio · Arlington
        </p>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */

function HeroTitle() {
  return (
    <div className="hero-title">
      <div className="hero-title-inner">
        <h1 className="hero-h1" aria-label="AngelB Studio">
          <span className="hero-word" aria-hidden>
            <Letters text="AngelB" />
          </span>
          <span className="hero-word" aria-hidden>
            <Letters text="Studio" from={6} />
          </span>
        </h1>
        <p className="hero-sub label">Braid specialist · Lashes · Makeup</p>
      </div>
    </div>
  );
}

/** A salon seal: the licence line runs around a slowly turning ring, scissors at the centre. */
function Seal() {
  const ring = "Licensed cosmetologist · Serving DFW · Arlington, Texas · ";
  return (
    <div className="seal group size-[104px] md:size-[168px]" role="img" aria-label="Licensed cosmetologist serving DFW">
      <svg viewBox="0 0 200 200" className="size-full overflow-visible text-char" aria-hidden>
        <defs>
          <path id="seal-ring" d="M 100 100 m -78 0 a 78 78 0 1 1 156 0 a 78 78 0 1 1 -156 0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 4" />
        <g className="seal-ring">
          <text fontSize="13" fill="currentColor" className="font-sans" style={{ letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <textPath href="#seal-ring" textLength="486" lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        </g>
        {/* Salon shears, blades nearly closed */}
        <g
          className="seal-scissors"
          transform="translate(100 100) rotate(-40) scale(3.1) translate(-11.5 -12)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g className="blade-a">
            <circle cx="3.5" cy="9.2" r="2.4" vectorEffect="non-scaling-stroke" />
            <path d="M5.6 10.3 L10 12 Q16 12.7 22 12.2" vectorEffect="non-scaling-stroke" />
          </g>
          <g className="blade-b">
            <circle cx="3.5" cy="14.8" r="2.4" vectorEffect="non-scaling-stroke" />
            <path d="M5.6 13.7 L10 12 Q16 11.3 22 11.8" vectorEffect="non-scaling-stroke" />
          </g>
          <circle cx="10" cy="12" r="0.7" fill="currentColor" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

function Hero() {
  return (
    <Scene id="top" className="hero">
      <div className="hero-frame">
        <div className="hero-camel">
          <div />
        </div>
        <span className="hero-ghost hidden md:block" aria-hidden>
          Beauty
        </span>

        {/* Side notes, like the reference's date and credit */}
        <p
          className="hero-in absolute bottom-[18svh] left-[6vw] hidden items-center gap-4 text-sm text-ash md:flex"
          style={v({ "--i": 3, writingMode: "vertical-rl", rotate: "180deg" })}
        >
          Arlington, Texas <span className="block h-16 w-px bg-ash/50" />
        </p>
        <div
          className="hero-in absolute top-[15svh] right-[5vw] z-[3] md:top-[30svh] md:right-[8vw]"
          style={v({ "--i": 4 })}
        >
          <Seal />
        </div>

        <HeroTitle />
        <div className="hero-figure">
          <Image
            src="/media/angel.png"
            alt="Angel, owner of AngelB Beauty Studio, in a leopard print suit"
            width={664}
            height={1598}
            sizes="(min-width: 768px) 37svh, 24svh"
            priority
          />
        </div>

        <div className="hero-shade" />
      </div>
    </Scene>
  );
}

/* ---------- Braids: what Angel does most ---------- */

function Braids() {
  return (
    <section id="braids" className="sheet bg-paper">
      <Reveal className="mx-auto max-w-[1320px] px-6 pt-28 pb-28 md:px-[6vw] md:pt-36 md:pb-36" threshold={0.12}>
        {/* Heading, clips, then the menu on phones; menu beside the clips on desktop */}
        <div className="grid items-start gap-x-16 gap-y-12 md:grid-cols-[1fr_1.05fr] lg:gap-x-24">
          <div>
            <h2 className="caps text-[clamp(80px,12vw,200px)] leading-[0.82]">
              <span className="r-line">
                <span style={v({ "--i": 0 })}>Braids</span>
              </span>
            </h2>
            <p className="r mt-8 max-w-[30rem] text-[17px] leading-[1.7] text-ash" style={v({ "--i": 1 })}>
              Braiding is what Angel does most. Every braid is a canvas where creativity meets
              precision, styled to suit you and built for comfort and longevity, from protective
              styles to special occasions.
            </p>
          </div>

          {/* Angel's braid work: one large arch that stays in view beside the menu */}
          <div className="r md:sticky md:top-28 md:col-start-2 md:row-span-2 md:row-start-1" style={v({ "--i": 1 })}>
            <BraidShowcase clips={braidClips} />
          </div>

          <div>
            <ul className="r border-t border-char/15" style={v({ "--i": 2 })}>
              {braidStyles.map((b) => (
                <li key={b.name} className="group border-b border-char/15 py-5">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="caps text-[clamp(26px,2.4vw,36px)] transition-colors duration-200 ease-soft group-hover:text-camel-deep">
                      {b.name}
                    </h3>
                    <p className="shrink-0 text-[15px] tabular-nums">
                      <span className="text-ash">from </span>
                      <span className="font-medium">{b.from}</span>
                    </p>
                  </div>
                  {b.tiers && (
                    <p className="mt-2 text-sm text-ash tabular-nums">
                      {b.tiers.map(([t, price], i) => (
                        <span key={t}>
                          {i > 0 && <span className="mx-2 text-char/30">·</span>}
                          {t} {price}
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="r mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 3 })}>
              <a
                href={WHATSAPP_BRAIDS}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
              >
                Book your braids
                <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
              </a>
              <Link href="/pricing" className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char">
                Full price list
              </Link>
            </div>
          </div>
        </div>

        <ol className="mt-24 grid gap-10 border-t border-char/15 pt-12 md:mt-32 md:grid-cols-3 md:gap-12">
          {braidSteps.map(([title, line], i) => (
            <li key={title} className="r" style={v({ "--i": i })}>
              <p className="caps text-[40px] text-camel-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="caps mt-3 text-[26px]">{title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-6 text-ash">{line}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  const fan = [
    { id: "05V51YBFSAB22HWW5P2CGN8VNS", label: "3D lash work", r: "-16deg", y: "0px", zoom: 1, pos: "center" },
    { id: "6JHB1K0TP24FT8R2A022EB7XHN", label: "Angel on the way to the studio", r: "0deg", y: "-24px", zoom: 1.62, pos: "center 45%" },
    { id: "2V2GWY576D5G7EK2FV7XBG43MD", label: "The studio's rose wall", r: "16deg", y: "0px", zoom: 1, pos: "15% 40%" },
  ];
  return (
    <section className="relative z-10 bg-ivory">
      <Reveal className="relative mx-auto grid max-w-[1320px] items-center gap-16 overflow-hidden px-6 pt-28 pb-32 md:grid-cols-[1.05fr_1fr] md:px-[6vw] md:pt-36 md:pb-40">
        <span
          aria-hidden
          className="r-ghost caps pointer-events-none absolute top-16 left-0 text-[28vw] text-char/[0.04] md:top-20 md:text-[17vw]"
        >
          Angel
        </span>

        <div className="relative">
          <h2 className="caps text-[clamp(44px,5.6vw,88px)]">
            {["Look good.", "Feel good.", "Be you."].map((line, i) => (
              <span key={line} className="r-line">
                <span style={v({ "--i": i + 1 })}>{line}</span>
              </span>
            ))}
          </h2>
          <div className="r mt-10 max-w-[30rem] space-y-4 text-[17px] leading-[1.7] text-ash" style={v({ "--i": 4 })}>
            <p>
              I’m Angel, the owner of AngelB Beauty Studio and a licensed cosmetologist proudly
              serving the DFW area. I specialize in braiding, makeup artistry and 3D lash
              applications.
            </p>
            <p>
              Beauty has always been a creative outlet for me. I take pride in the details, and I
              work closely with each client to bring their vision to life.
            </p>
          </div>
          <div className="r mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 5 })}>
            <a
              href={WHATSAPP}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
            >
              Message Angel
              <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
            </a>
            <a href={INSTAGRAM} className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char">
              @angelb_beautystudio
            </a>
          </div>
        </div>

        <div className="fan" aria-label="Clips from the studio">
          {fan.map((f, i) => (
            <div key={f.id} className="fan-card" style={v({ "--r": f.r, "--y": f.y, "--i": i, zIndex: i === 1 ? 2 : 1 })}>
              <Clip id={f.id} label={f.label} zoom={f.zoom} position={f.pos} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Marquee ---------- */

function Marquee() {
  const words = ["Knotless braids", "Boho braids", "Stitch braids", "Fulani braids", "Senegalese twist", "Box braids", "Lashes", "Makeup"];
  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="caps px-8 text-[clamp(48px,7vw,112px)]">{w}</span>
          <span className="size-3 rounded-full bg-camel-deep" />
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden className="relative z-10 overflow-hidden border-y border-char/10 bg-paper py-10">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------- Services ---------- */

function Services() {
  return (
    <Scene id="services" className="svc relative z-10 bg-ivory">
      <div className="svc-frame">
        <div className="svc-track">
          <div className="flex w-[80vw] flex-none flex-col justify-center md:w-[30vw]">
            <h2 className="caps text-[clamp(56px,7vw,120px)]">
              What
              <br />
              Angel
              <br />
              does
            </h2>
            <p className="mt-8 max-w-sm text-[17px] leading-[1.7] text-ash">
              Every service starts with a consultation and ends with aftercare guidance.
            </p>
          </div>

          {services.map((s, i) => (
            <a
              key={s.name}
              href={s.href}
              className="svc-card group block"
              style={v({ "--at": (i + 1) / (services.length + 1) })}
            >
              <span className="caps hollow relative z-10 -mb-[0.45em] block pl-4 text-[clamp(72px,8vw,136px)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Clip id={s.video} label={`${s.name} by Angel`} zoom={s.zoom ?? 1} position={s.position} />
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h3 className="caps text-[clamp(28px,2.4vw,40px)]">{s.name}</h3>
                  <p className="mt-3 max-w-[24rem] text-[15px] leading-6 text-ash">{s.line}</p>
                </div>
                <span className="mt-1 grid size-12 flex-none place-items-center rounded-full border border-char/20 transition-[background-color,color,border-color] duration-200 ease-soft group-hover:border-char group-hover:bg-char group-hover:text-ivory">
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
          <div className="w-[6vw] flex-none" />
        </div>
      </div>
    </Scene>
  );
}

/* ---------- Prices ---------- */

function Prices() {
  return (
    <Scene id="prices" className="prices relative z-10 bg-ivory">
      <div className="prices-frame">
        {/* Swatches, like the reference's colour circles */}
        <div className="swatch swatch-grow bg-camel" style={{ left: "calc(66vw - 20vmin)", top: "calc(50svh - 34vmin)", alignItems: "start", paddingTop: "8vmin" }}>
          <div>
            <p className="caps text-[4vmin]">Braids</p>
            <p className="label mt-2 text-char/70">from $100</p>
          </div>
        </div>
        <div className="swatch swatch-out border border-char/10 bg-paper" style={{ left: "calc(66vw - 17vmin)", top: "calc(50svh - 12vmin)", width: "34vmin", alignItems: "start", paddingTop: "7vmin" }}>
          <div>
            <p className="caps text-[3.6vmin]">Hair</p>
            <p className="label mt-2 text-ash">from $60</p>
          </div>
        </div>
        <div className="swatch swatch-out bg-char text-ivory" style={{ left: "calc(66vw - 14vmin)", top: "calc(50svh + 8vmin)", width: "28vmin" }}>
          <div>
            <p className="caps text-[3.2vmin]">Skin & nails</p>
            <p className="label mt-2 text-ivory/60">from $35</p>
          </div>
        </div>

        <div className="prices-intro absolute top-1/2 left-6 max-w-md -translate-y-1/2 md:left-[6vw]">
          <p className="label text-ash">The menu</p>
          <h2 className="caps mt-6 text-[clamp(56px,7vw,120px)]">Prices</h2>
          <p className="mt-6 text-[17px] leading-[1.7] text-ash">
            Starting prices from Angel’s menu.
          </p>
        </div>

        <div className="prices-board absolute inset-0 flex flex-col justify-center px-6 md:px-[6vw]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="caps text-[clamp(48px,6vw,104px)]">The menu</h2>
            <Link href="/pricing" className="label flex items-center gap-3 pb-3 text-char">
              Full price list <Arrow />
            </Link>
          </div>
          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-14">
            {prices.map((p) => (
              <div key={p.group}>
                <h3 className="caps border-b border-char/25 pb-3 text-[28px]">{p.group}</h3>
                <ul className="mt-2">
                  {p.items.map(([name, price]) => (
                    <li key={name} className="flex items-baseline py-1.5 text-[15px] md:py-2 md:text-base">
                      <span>{name}</span>
                      <span aria-hidden className="mx-3 flex-1 -translate-y-1 border-b border-dotted border-char/40" />
                      <span className="font-medium tabular-nums">{price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-char/70">A + means a starting price</p>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- Book ---------- */

function Book() {
  return (
    <section id="book" className="sheet bg-night text-ivory">
      <Reveal className="relative mx-auto max-w-[1320px] overflow-hidden px-6 pt-28 md:px-[6vw] md:pt-36" threshold={0.15}>
        <div className="relative grid gap-16 md:grid-cols-[1fr_1.2fr] md:gap-24">
          <div>
            <p className="r label text-ivory/55" style={v({ "--i": 0 })}>
              Appointments
            </p>
            <h2 className="caps mt-6 text-[clamp(48px,6vw,104px)]">
              {["Book with", "Angel"].map((line, i) => (
                <span key={line} className="r-line">
                  <span style={v({ "--i": i + 1 })}>{line}</span>
                </span>
              ))}
            </h2>
            <p className="r mt-8 max-w-sm text-[17px] leading-[1.7] text-ivory/70" style={v({ "--i": 3 })}>
              Send the service you want and a time that suits you. Angel replies on WhatsApp.
            </p>

            <dl className="r mt-12 grid gap-8 text-[15px]" style={v({ "--i": 4 })}>
              <div>
                <dt className="label text-ivory/50">Phone and WhatsApp</dt>
                <dd className="mt-2 text-xl tabular-nums">
                  <a href={PHONE_TEL} className="transition-colors hover:text-camel">
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-ivory/50">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-camel">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-ivory/50">Hours</dt>
                <dd className="mt-3">
                  <table className="w-full max-w-sm">
                    <tbody>
                      {hours.map(([day, time]) => (
                        <tr key={day} className="border-b border-ivory/10">
                          <td className="py-2 pr-6 text-ivory/70">{day}</td>
                          <td className="py-2 text-right tabular-nums">{time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </dd>
              </div>
            </dl>
          </div>

          <div className="r md:pt-24" style={v({ "--i": 3 })}>
            <BookingForm services={bookable} />
          </div>
        </div>

        <footer className="relative mt-32 border-t border-ivory/10 pt-16 pb-32">
          <p aria-hidden className="caps text-center text-[22vw] leading-[0.8] text-ivory md:text-[17vw]">
            AngelB
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 text-sm text-ivory/55">
            <p>© 2026 AngelB Beauty Studio · Arlington, Texas</p>
            <div className="flex gap-6">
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
          </div>
        </footer>
      </Reveal>
    </section>
  );
}
