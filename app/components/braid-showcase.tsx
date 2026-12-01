"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

type Slide = { src: string; label: string };

const DURATION = 4500;

/**
 * One large arch that shows braid photos in turn, crossfading with a slow zoom.
 * Story-style bars underneath show progress and let people jump to a style.
 */
export function BraidShowcase({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = useCallback(() => setActive((a) => (a + 1) % slides.length), [slides.length]);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [active, inView, reduced, next]);

  return (
    <div ref={wrap}>
      <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-camel-deep">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.label}
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            priority={i === 0}
            aria-hidden={i !== active}
            className="object-cover transition-[opacity,transform] duration-[1200ms] ease-soft"
            style={{
              opacity: i === active ? 1 : 0,
              transform: i === active && !reduced ? "scale(1.04)" : "scale(1)",
            }}
          />
        ))}
        <p className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-4 py-2 text-sm text-char backdrop-blur-sm">
          {slides[active].label}
        </p>
      </div>

      <div className="mt-5 flex gap-2" role="tablist" aria-label="Braid styles">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={s.label}
            onClick={() => setActive(i)}
            className="relative h-6 flex-1"
          >
            <span className="absolute inset-x-0 top-1/2 block h-px overflow-hidden bg-char/15">
              <span
                key={`${active}-${i}`}
                className="absolute inset-0 origin-left bg-char"
                style={{
                  transform: i < active || (i === active && (reduced || !inView)) ? "scaleX(1)" : "scaleX(0)",
                  animation: i === active && inView && !reduced ? `story ${DURATION}ms linear forwards` : undefined,
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
