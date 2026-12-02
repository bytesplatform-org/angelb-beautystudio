import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BookBand } from "../../components/book-band";
import { BraidCard } from "../../components/braid-menu";
import { braidServices } from "../../braids";
import Image from "next/image";
import { Arrow } from "../../components/booking-form";
import { Clip, Reveal, SmoothScroll } from "../../components/motion";
import { SiteHeader } from "../../components/site-header";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "../../data";
import { getService, servicesContent, type ServiceContent } from "../../services-content";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export async function generateStaticParams() {
  return servicesContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} in Arlington, TX · AngelB Beauty Studio`,
    description: `${s.lead} By Angel, a licensed cosmetologist in Arlington, Texas.`,
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const book = `${WHATSAPP}?text=${encodeURIComponent(s.whatsappText)}`;
  const isBraids = s.slug === "braiding";

  return (
    // No intro curtain on inner pages, so the header animates in straight away
    <div style={v({ "--d": "0.1s" })}>
      <SmoothScroll />
      <SiteHeader phone={PHONE_DISPLAY} phoneHref={PHONE_TEL} />
      <main className="bg-ivory">
        <Hero s={s} book={book} />
        {isBraids ? (
          <BraidCatalog />
        ) : (
          <>
            {s.sections && <Sections s={s} />}
            <Personal s={s} />
            <IdealAndSteps s={s} />
            {!s.sections && <Prices s={s} book={book} />}
          </>
        )}
        <OtherServices current={s.slug} />
        <BookBand whatsapp={book} />
      </main>
    </div>
  );
}

/* ---------- Hero: name and promise on ivory, her work in an arch on camel ---------- */

function Hero({ s, book }: { s: ServiceContent; book: string }) {
  const clip = s.clips[0];
  return (
    <section className="grid min-h-svh md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 pt-32 pb-16 md:px-[6vw] md:pt-28 md:pb-20">
        <p className="hero-in text-sm text-ash" style={v({ "--i": 0 })}>
          <Link href="/#services" className="transition-colors hover:text-char">
            Services
          </Link>
          <span className="mx-2 text-char/30">/</span>
          {s.name}
        </p>
        <h1
          className={`hero-in caps mt-6 leading-[0.88] ${
            // Long words like "Transformations" need a smaller size to fit their half
            s.name.split(" ").some((w) => w.length >= 10)
              ? "text-[clamp(30px,8.2vw,44px)] md:text-[clamp(40px,4vw,76px)]"
              : "text-[clamp(56px,7.4vw,136px)]"
          }`}
          style={v({ "--i": 1 })}
        >
          {s.name}
        </h1>
        <p className="hero-in mt-8 max-w-[34rem] font-serif text-[clamp(22px,2vw,30px)] leading-[1.25]" style={v({ "--i": 2 })}>
          {s.headline}
        </p>
        <p className="hero-in mt-4 max-w-[32rem] text-[17px] leading-[1.7] text-ash" style={v({ "--i": 3 })}>
          {s.lead}
        </p>
        <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={v({ "--i": 4 })}>
          <a
            href={book}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
          >
            {s.bookLabel}
            <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </a>
          <Link href="/pricing" className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char">
            See pricing
          </Link>
        </div>
      </div>

      <div className="relative min-h-[72svh] overflow-hidden bg-camel md:min-h-0">
        {s.heroCredit && (
          <a
            href={s.heroCredit.href}
            className="absolute right-4 bottom-3 z-10 rounded-full bg-paper/80 px-3 py-1 text-[11px] text-ash backdrop-blur-sm transition-colors hover:text-char"
          >
            {s.heroCredit.text}
          </a>
        )}
        <div className="service-arch absolute bottom-0 left-1/2 w-[min(76vw,30rem)] -translate-x-1/2 md:w-[min(30vw,48svh)]">
          {s.heroImage ? (
            <div className="clip h-full w-full">
              <Image
                src={s.heroImage}
                alt={s.name}
                fill
                priority
                unoptimized={s.heroImage.endsWith(".svg")}
                sizes="(min-width: 768px) 30vw, 76vw"
                className="object-cover"
                style={{ objectPosition: s.heroPosition ?? "center" }}
              />
            </div>
          ) : (
            <Clip id={clip.id} label={clip.label} position={clip.position} zoom={clip.zoom ?? 1} priority className="h-full w-full" />
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Separate treatments on one page (hair treatments) ---------- */

function Sections({ s }: { s: ServiceContent }) {
  return (
    <section className="relative z-10 bg-paper">
      <Reveal className="mx-auto max-w-[1320px] px-6 py-24 md:px-[6vw] md:py-32" threshold={0.1}>
        <h2 className="r caps text-[clamp(40px,4.4vw,72px)]">Treatments</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {s.sections!.map((t, i) => (
            <article
              key={t.name}
              id={t.name.toLowerCase().replace(/\s+/g, "-")}
              className="r flex scroll-mt-28 flex-col rounded-2xl border border-char/10 bg-ivory p-7 md:p-8"
              style={v({ "--i": i + 1 })}
            >
              <p className="caps text-[40px] leading-none text-camel-deep">{String(i + 1).padStart(2, "0")}</p>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="caps text-[30px] leading-none">{t.name}</h3>
                <p className={`shrink-0 tabular-nums ${t.price ? "caps text-[28px] leading-none" : "text-sm text-ash"}`}>
                  {t.price ?? "Price on request"}
                </p>
              </div>
              <p className="mt-5 text-[15px] leading-[1.7] text-ash">{t.description}</p>
              <ul className="mt-6 grid gap-3 border-t border-char/10 pt-5 text-[15px]">
                {t.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-camel-deep" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <BookButton href={`${WHATSAPP}?text=${encodeURIComponent(t.whatsappText)}`} label="Book this treatment" />
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Angel's own words about the service ---------- */

function Personal({ s }: { s: ServiceContent }) {
  return (
    <section className="relative z-10 bg-paper">
      <Reveal className="mx-auto grid max-w-[1320px] gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:px-[6vw] md:py-32">
        <h2 className="caps text-[clamp(40px,4.4vw,72px)] leading-[0.95]">
          <span className="r-line">
            <span style={v({ "--i": 0 })}>{s.personalTitle}</span>
          </span>
        </h2>
        <div className="r space-y-5 text-[17px] leading-[1.75] text-ash" style={v({ "--i": 1 })}>
          {s.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Who it suits and how it works ---------- */

function IdealAndSteps({ s }: { s: ServiceContent }) {
  return (
    <section className="bg-ivory">
      <Reveal className="mx-auto grid max-w-[1320px] gap-16 px-6 py-24 md:grid-cols-2 md:gap-20 md:px-[6vw] md:py-32" threshold={0.15}>
        <div>
          <h2 className="r caps text-[clamp(32px,3vw,48px)]">Ideal for</h2>
          <ul className="mt-8 border-t border-char/15">
            {s.idealFor.map((item, i) => (
              <li key={item} className="r flex items-center gap-4 border-b border-char/15 py-5 text-[17px]" style={v({ "--i": i + 1 })}>
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-camel-deep" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="r caps text-[clamp(32px,3vw,48px)]">How it works</h2>
          <ol className="mt-8 grid gap-8">
            {s.steps.map(([title, line], i) => (
              <li key={title} className="r grid grid-cols-[3.5rem_1fr] gap-4" style={v({ "--i": i + 1 })}>
                <span className="caps text-[40px] leading-none text-camel-deep">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="caps text-[24px]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-ash">{line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Prices ---------- */

/** Braiding: every style from the braid menu, with photo, price, time, deposit and description */
function BraidCatalog() {
  return (
    <section className="relative z-10 bg-paper">
      <Reveal className="mx-auto max-w-[1320px] px-6 py-24 md:px-[6vw] md:py-32" threshold={0.02}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="r caps text-[clamp(40px,4.4vw,72px)]">Every style</h2>
          <p className="r text-[15px] text-ash" style={v({ "--i": 1 })}>
            A + means a starting price
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* The prep service has several options, so it goes last where its height doesn't leave gaps */}
          {[...braidServices.filter((b) => !b.options), ...braidServices.filter((b) => b.options)].map((b, i) => (
            <BraidCard key={b.slug} b={b} i={i} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Prices({ s, book }: { s: ServiceContent; book: string }) {
  return (
    <section className="bg-paper">
      <Reveal className="mx-auto grid max-w-[1320px] items-end gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:px-[6vw] md:py-28" threshold={0.2}>
        <div>
          <h2 className="r caps text-[clamp(40px,4.4vw,72px)]">Pricing</h2>
          {s.prices ? (
            <ul className="r mt-8 border-t border-char/15" style={v({ "--i": 1 })}>
              {s.prices.map(([name, price]) => (
                <li key={name} className="flex items-baseline border-b border-char/15 py-4 text-[17px]">
                  <span>{name}</span>
                  <span aria-hidden className="mx-3 flex-1 -translate-y-1 border-b border-dotted border-char/30" />
                  <span className="font-medium tabular-nums">{price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <>
              {s.areas && (
                <ul className="r mt-8 grid grid-cols-2 gap-x-8 border-t border-char/15" style={v({ "--i": 1 })}>
                  {s.areas.map((a) => (
                    <li key={a} className="flex items-center gap-3 border-b border-char/15 py-4 text-[17px]">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-camel-deep" />
                      {a}
                    </li>
                  ))}
                </ul>
              )}
              <p className="r mt-6 max-w-md text-[17px] leading-[1.7] text-ash" style={v({ "--i": 2 })}>
                {s.areas
                  ? "Message Angel with the areas you'd like waxed and she’ll share the price."
                  : "Message Angel with what you have in mind and she’ll share the price for your look."}
              </p>
            </>
          )}
        </div>
        <div className="r flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end" style={v({ "--i": 2 })}>
          <BookButton href={book} label={s.bookLabel} />
          <Link href="/pricing" className="text-[15px] text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char">
            Full price list
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function BookButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group inline-flex h-14 items-center gap-3 rounded-full bg-char px-8 text-[15px] font-medium text-ivory transition-[background-color,transform] duration-200 ease-soft hover:bg-night active:scale-[0.98]"
    >
      {label}
      <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
    </a>
  );
}

/* ---------- The other services ---------- */

function OtherServices({ current }: { current: string }) {
  const others = servicesContent.filter((o) => o.slug !== current);
  return (
    <section className="bg-ivory">
      <Reveal className="mx-auto max-w-[1320px] px-6 py-24 md:px-[6vw] md:py-28" threshold={0.15}>
        <h2 className="r caps text-[clamp(32px,3vw,48px)]">More from Angel</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-5">
          {others.map((o, i) => (
            <li key={o.slug} className="r" style={v({ "--i": i + 1 })}>
              <Link href={`/services/${o.slug}`} className="group block">
                <span className="block aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-xl bg-camel-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element -- poster frames are already sized for this */}
                  <img
                    src={o.heroImage ?? `/media/${o.clips[0].id}.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-soft group-hover:scale-105"
                    style={
                      o.heroImage
                        ? { objectPosition: o.heroPosition ?? "center" }
                        : { objectPosition: o.clips[0].position, scale: o.clips[0].zoom ?? 1 }
                    }
                  />
                </span>
                <span className="mt-4 flex items-center justify-between gap-3">
                  <span className="caps text-[20px] leading-tight transition-colors duration-200 ease-soft group-hover:text-camel-deep">
                    {o.name}
                  </span>
                  <Arrow className="shrink-0 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
