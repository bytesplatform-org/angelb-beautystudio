import Image from "next/image";
import type { CSSProperties } from "react";
import { braidDuration, braidPrice, type BraidService } from "../braids";
import { WHATSAPP } from "../data";
import { Arrow } from "./booking-form";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export const bookBraid = (name: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(`Hi Angel, I'd like to book ${name}.`)}`;

/** Duration and deposit, e.g. "4 hr · $20 deposit" */
export function BraidMeta({ b, className = "" }: { b: BraidService; className?: string }) {
  return (
    <p className={`text-sm text-ash tabular-nums ${className}`}>
      {braidDuration(b.minutes)} · ${b.deposit} deposit
    </p>
  );
}

function Photo({ b, sizes }: { b: BraidService; sizes: string }) {
  if (b.image) {
    return <Image src={b.image} alt={b.name} fill sizes={sizes} className="object-cover" />;
  }
  // No photo for this style: a quiet camel panel with the name
  return (
    <span className="absolute inset-0 grid place-items-center bg-camel p-6 text-center">
      <span className="caps text-[28px] leading-tight text-char/70">{b.name}</span>
    </span>
  );
}

/** Full card for the Braiding page: photo, price, duration, deposit, description, book button. */
export function BraidCard({ b, i = 0 }: { b: BraidService; i?: number }) {
  return (
    <article className="r flex flex-col overflow-hidden rounded-2xl border border-char/10 bg-paper" style={v({ "--i": i % 3 })}>
      <div className="relative aspect-[4/5] overflow-hidden bg-camel-deep">
        <Photo b={b} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="caps text-[26px] leading-[1.05]">{b.name}</h3>
          <p className="caps shrink-0 text-[28px] leading-none tabular-nums">{braidPrice(b)}</p>
        </div>
        <BraidMeta b={b} className="mt-2" />
        <p className="mt-4 text-[15px] leading-[1.7] text-ash">{b.description}</p>
        {b.options && (
          <ul className="mt-5 grid gap-4">
            {b.options.map((o) => (
              <li key={o.name} className="border-t border-char/10 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-medium">{o.name}</p>
                  <p className="font-medium tabular-nums">${o.price}</p>
                </div>
                <ul className="mt-2 grid gap-1 text-sm text-ash">
                  {o.points.map((pt) => (
                    <li key={pt}>· {pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
        {b.note && <p className="mt-4 rounded-xl bg-ivory p-4 text-sm leading-6 text-ash">{b.note}</p>}
        <div className="mt-auto pt-6">
          <a
            href={bookBraid(b.name)}
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-char/20 px-6 text-[15px] transition-[background-color,color,border-color] duration-200 ease-soft hover:border-char hover:bg-char hover:text-ivory"
          >
            Book this style
            <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </article>
  );
}

/** Compact price list: thumbnail, name, duration and deposit, price. */
export function BraidPriceList({ items }: { items: BraidService[] }) {
  return (
    <ul className="border-t border-char/15">
      {items.map((b) => (
        <li key={b.slug} className="flex items-center gap-4 border-b border-char/15 py-4">
          <span className="relative size-14 shrink-0 overflow-hidden rounded-t-full rounded-b-lg bg-camel-deep">
            {b.image ? (
              <Image src={b.image} alt="" fill sizes="56px" className="object-cover" />
            ) : (
              <span className="absolute inset-0 bg-camel" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="caps text-[clamp(19px,1.7vw,24px)] leading-tight">{b.name}</p>
            <BraidMeta b={b} className="mt-1" />
          </div>
          <p className="caps shrink-0 text-[clamp(20px,1.8vw,26px)] tabular-nums">{braidPrice(b)}</p>
        </li>
      ))}
    </ul>
  );
}
