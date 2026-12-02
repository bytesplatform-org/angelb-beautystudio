import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BookBand } from "../components/book-band";
import { Arrow } from "../components/booking-form";
import { Clip, Reveal, SmoothScroll } from "../components/motion";
import { PhotoCarousel } from "../components/photo-carousel";
import { SiteHeader } from "../components/site-header";
import { PHONE_DISPLAY, PHONE_TEL, TIKTOK } from "../data";

export const metadata: Metadata = {
  title: "Results · AngelB Beauty Studio · Arlington, TX",
  description:
    "Real results from AngelB Beauty Studio in Arlington, Texas: braids, highland twists, Fulani braids, makeup and facials.",
};

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

// Angel's own TikTok posts: videos, plus one photo carousel (before and after)
type Result = {
  title: string;
  note: string;
  href: string;
  tiktok: string;
  video?: string;
  photos?: { src: string; label: string; alt: string }[];
};

const results: Result[] = [
  {
    video: "braids-tiktok",
    title: "Knotless braids",
    note: "Long knotless braids with blonde highlights",
    href: "/services/braiding",
    tiktok: `${TIKTOK}/video/7710935992898800910`,
  },
  {
    video: "highland-twist-tiktok",
    title: "Highland twist",
    note: "A fresh look with a flawless finish",
    href: "/services/braiding",
    tiktok: `${TIKTOK}/video/7707377429295156493`,
  },
  {
    video: "makeup-tiktok",
    title: "Makeup",
    note: "From bare skin to the finished look",
    href: "/services/makeup-artistry",
    tiktok: `${TIKTOK}/video/7708944268588551437`,
  },
  {
    title: "Soft, bouncy curls",
    note: "From flat and tired to soft, bouncy curls",
    href: "/services/hair-treatments",
    tiktok: `${TIKTOK}/photo/7712609995128392973`,
    photos: [
      { src: "/media/results/curls-before.jpg", label: "Before", alt: "Short blonde hair before, flat and dry" },
      { src: "/media/results/curls-after.jpg", label: "After", alt: "The same hair after, set in soft blonde curls" },
      { src: "/media/results/curls-closeup.jpg", label: "Close-up", alt: "Close-up of the finished curls" },
    ],
  },
  {
    video: "fulani-braids-tiktok",
    title: "Fulani braids",
    note: "Angel at work, braiding in the studio",
    href: "/services/braiding",
    tiktok: `${TIKTOK}/video/7708960841596439821`,
  },
  {
    video: "facial-tiktok",
    title: "Facial",
    note: "Steam, cleanse and a calm hour for your skin",
    href: "/services/arlington-facial-treatment",
    tiktok: `${TIKTOK}/video/7714092980520357133`,
  },
];

export default function ResultsPage() {
  return (
    // No intro curtain on inner pages, so the header animates in straight away
    <div style={v({ "--d": "0.1s" })}>
      <SmoothScroll />
      <SiteHeader phone={PHONE_DISPLAY} phoneHref={PHONE_TEL} />
      <main className="bg-ivory">
        <Reveal as="header" className="mx-auto grid max-w-[1320px] items-end gap-10 px-6 pt-36 pb-14 md:grid-cols-[1.2fr_1fr] md:px-[6vw] md:pt-44 md:pb-20">
          <h1 className="caps text-[clamp(80px,13vw,220px)] leading-[0.82]">
            <span className="r-line">
              <span style={v({ "--i": 0 })}>Results</span>
            </span>
          </h1>
          <div className="r md:pb-4" style={v({ "--i": 1 })}>
            <p className="max-w-md text-[17px] leading-[1.7] text-ash">
              Real clients, real results, straight from the studio. See more on Angel’s TikTok.
            </p>
            <a
              href={TIKTOK}
              className="mt-5 inline-flex items-center gap-2 text-[15px] text-char underline decoration-char/30 underline-offset-4 transition-colors hover:text-camel-deep"
            >
              @angelb_beautystudio0 on TikTok
            </a>
          </div>
        </Reveal>

        <section className="bg-paper">
          <Reveal className="mx-auto max-w-[1320px] px-6 py-20 md:px-[6vw] md:py-28" threshold={0.05}>
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((r, i) => (
                <li
                  key={r.tiktok}
                  className={`r ${i % 3 === 1 ? "lg:translate-y-16" : ""}`}
                  style={v({ "--i": i % 3 })}
                >
                  {r.photos ? (
                    <PhotoCarousel photos={r.photos} />
                  ) : (
                    <Clip
                      id={r.video!}
                      label={`${r.title} by Angel`}
                      position="center"
                      className="aspect-[9/16] rounded-t-[999px] rounded-b-2xl"
                    />
                  )}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="caps text-[28px] leading-tight">{r.title}</h2>
                      <p className="mt-1 text-[15px] leading-6 text-ash">{r.note}</p>
                    </div>
                    <Link
                      href={r.href}
                      aria-label={`${r.title}: see the service`}
                      className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-char/20 transition-[background-color,color,border-color] duration-200 ease-soft hover:border-char hover:bg-char hover:text-ivory"
                    >
                      <Arrow />
                    </Link>
                  </div>
                  <a
                    href={r.tiktok}
                    className="mt-3 inline-block text-sm text-ash underline decoration-ash/30 underline-offset-4 transition-colors hover:text-char"
                  >
                    Watch on TikTok
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <BookBand />
      </main>
    </div>
  );
}
