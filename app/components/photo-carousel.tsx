"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; label: string; alt: string };

/** A small before-and-after carousel: crossfading photos with labelled tabs and arrows. */
export function PhotoCarousel({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((a) => (a + d + photos.length) % photos.length);

  return (
    <div className={className}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-camel-deep">
        {photos.map((p, i) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            aria-hidden={i !== active}
            className="object-cover transition-opacity duration-500 ease-soft"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="grid size-10 place-items-center rounded-full bg-paper/90 text-char backdrop-blur-sm transition-colors hover:bg-paper"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="rounded-full bg-paper/90 px-4 py-2 text-sm text-char backdrop-blur-sm" aria-live="polite">
            {photos[active].label}
          </p>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="grid size-10 place-items-center rounded-full bg-paper/90 text-char backdrop-blur-sm transition-colors hover:bg-paper"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mt-4 flex gap-2" role="tablist" aria-label="Photos">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors duration-150 ease-soft ${
              i === active ? "border-char bg-char text-ivory" : "border-char/20 text-ash hover:border-char hover:text-char"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
