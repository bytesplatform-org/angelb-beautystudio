import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "./booking-form";
import { Reveal } from "./motion";
import { EMAIL, INSTAGRAM, PHONE_DISPLAY, PHONE_TEL, WHATSAPP, hours } from "../data";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Dark booking band with hours, then the footer. Shared by the inner pages. */
export function BookBand({ whatsapp = WHATSAPP }: { whatsapp?: string }) {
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
                href={whatsapp}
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
            <Link href="/legal/terms" className="transition-colors hover:text-ivory">
              Terms
            </Link>
            <Link href="/legal/privacy" className="transition-colors hover:text-ivory">
              Privacy
            </Link>
          </div>
        </footer>
      </Reveal>
    </section>
  );
}
