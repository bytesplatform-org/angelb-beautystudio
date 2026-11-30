import Image from "next/image";
import type { CSSProperties } from "react";
import { BookingForm, Arrow } from "./components/booking-form";
import { Clip, Reveal, Scene, SmoothScroll } from "./components/motion";
import {
  EMAIL,
  INSTAGRAM,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE,
  WHATSAPP,
  bookable,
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
      <main>
        <Hero />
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

function HeroTitle({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="hero-title" aria-hidden={hidden || undefined}>
      <h1 className="hero-h1" aria-label={hidden ? undefined : "AngelB Studio"}>
        <span className="hero-word" aria-hidden>
          <Letters text="AngelB" />
        </span>
        <span className="hero-word" aria-hidden>
          <Letters text="Studio" from={6} />
        </span>
      </h1>
      <p className="hero-sub label">Braids · Lashes · Makeup</p>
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
        {["16vw", "50vw", "84vw"].map((left, i) => (
          <span key={left} className="hero-rule hidden md:block" style={v({ left, "--i": i })} />
        ))}
        <span className="hero-ghost hidden md:block" aria-hidden>
          Beauty
        </span>

        {/* Top bar */}
        <header className="absolute inset-x-0 top-0 z-20 flex h-24 items-center justify-between px-6 md:px-[6vw]">
          <a href="#top" className="hero-in flex items-center gap-3" style={v({ "--i": 0 })}>
            <Image src="/media/logo.webp" alt="AngelB Beauty Studio" width={44} height={44} className="size-11 rounded-full" priority />
          </a>
          <nav aria-label="Main" className="hero-in hidden gap-10 text-[15px] md:flex" style={v({ "--i": 1 })}>
            {[
              ["Services", "#services"],
              ["Prices", "#prices"],
              ["Book", "#book"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-soft hover:after:scale-x-100">
                {label}
              </a>
            ))}
          </nav>
          <a href={PHONE_TEL} className="hero-in text-[15px] tabular-nums" style={v({ "--i": 2 })}>
            {PHONE_DISPLAY}
          </a>
        </header>

        {/* Side notes, like the reference's date and credit */}
        <p
          className="hero-in absolute bottom-[18svh] left-[6vw] hidden items-center gap-4 text-sm text-ash md:flex"
          style={v({ "--i": 3, writingMode: "vertical-rl", rotate: "180deg" })}
        >
          Arlington, Texas <span className="block h-16 w-px bg-ash/50" />
        </p>
        <p
          className="hero-in absolute top-[40svh] right-[6vw] hidden text-[15px] leading-6 text-char md:block"
          style={v({ "--i": 4 })}
        >
          Licensed cosmetologist
          <br />
          <span className="pl-6">serving DFW</span>
        </p>

        <HeroTitle />
        <div className="hero-figure">
          <Clip
            id="7VBMQQEGTD8ZSV37E8ZBRHZGC9"
            label="Angel, owner of AngelB Beauty Studio"
            zoom={1.64}
            position="center 45%"
            priority
          />
          <HeroTitle hidden />
        </div>

        <div className="hero-shade" />
      </div>
    </Scene>
  );
}

/* ---------- About ---------- */

function About() {
  const fan = [
    { id: "3HK2GZ72M6V56HD8FPQCNZTTJ9", label: "Fresh stitch braids", r: "-16deg", y: "0px", zoom: 1, pos: "center" },
    { id: "6JHB1K0TP24FT8R2A022EB7XHN", label: "Angel on the way to the studio", r: "0deg", y: "-24px", zoom: 1.62, pos: "center 45%" },
    { id: "2V2GWY576D5G7EK2FV7XBG43MD", label: "The studio's rose wall", r: "16deg", y: "0px", zoom: 1, pos: "15% 40%" },
  ];
  return (
    <section className="sheet bg-paper">
      <Reveal className="relative mx-auto grid max-w-[1320px] items-center gap-16 overflow-hidden px-6 pt-28 pb-32 md:grid-cols-[1.05fr_1fr] md:px-[6vw] md:pt-36 md:pb-40">
        <span
          aria-hidden
          className="r-ghost caps pointer-events-none absolute top-16 left-0 text-[28vw] text-char/[0.04] md:top-20 md:text-[17vw]"
        >
          Angel
        </span>

        <div className="relative">
          <p className="r label text-ash" style={v({ "--i": 0 })}>
            A few words from Angel
          </p>
          <h2 className="caps mt-6 text-[clamp(44px,5.6vw,88px)]">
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
  const words = ["Braiding", "Makeup", "3D lashes", "Wig installs", "Silk press", "Facials", "Relaxers"];
  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`caps px-8 text-[clamp(48px,7vw,112px)] ${i % 2 ? "hollow" : ""}`}>{w}</span>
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
            <p className="label text-ash">Services · 01 — 05</p>
            <h2 className="caps mt-6 text-[clamp(56px,7vw,120px)]">
              What
              <br />
              Angel
              <br />
              does
            </h2>
            <p className="mt-8 max-w-sm text-[17px] leading-[1.7] text-ash">
              Every service starts with a consultation and ends with aftercare guidance.
            </p>
            <p className="label mt-10 flex items-center gap-4 text-char">
              Keep scrolling <span className="block h-px w-16 bg-char" />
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

        <div className="absolute inset-x-6 bottom-8 h-px bg-char/10 md:inset-x-[6vw]">
          <div className="svc-progress h-px bg-char" />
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
            Starting prices from Angel’s menu. Scroll to open it.
          </p>
        </div>

        <div className="prices-board absolute inset-0 flex flex-col justify-center px-6 md:px-[6vw]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="caps text-[clamp(48px,6vw,104px)]">The menu</h2>
            <a href={`${SITE}/pricing`} className="label flex items-center gap-3 pb-3 text-char">
              Full price list <Arrow />
            </a>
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
        <span aria-hidden className="r-ghost caps hollow pointer-events-none absolute -top-4 right-0 text-[30vw] md:text-[20vw]" style={v({ "--sc": "rgb(242 239 235 / 0.12)" })}>
          Book
        </span>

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
          <p aria-hidden className="caps hollow text-center text-[22vw] leading-[0.8] md:text-[17vw]" style={v({ "--sc": "rgb(242 239 235 / 0.35)" })}>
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
