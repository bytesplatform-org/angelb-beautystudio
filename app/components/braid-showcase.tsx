"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

type ClipInfo = { id: string; label: string; position: string };

const DURATION = 6000;

/**
 * One large arch that plays Angel's braid clips in turn, crossfading between them.
 * Story-style bars underneath show progress and let people jump to a clip.
 */
export function BraidShowcase({ clips }: { clips: ClipInfo[] }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const wrap = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Only the visible clip plays, and only while the showcase is on screen
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && inView && !reduced) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, inView, reduced]);

  const next = useCallback(() => setActive((a) => (a + 1) % clips.length), [clips.length]);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [active, inView, reduced, next]);

  return (
    <div ref={wrap} className="braid-showcase">
      <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl bg-camel-deep">
        {clips.map((c, i) => (
          <video
            key={c.id}
            ref={(el) => {
              videos.current[i] = el;
            }}
            src={`/media/${c.id}.mp4`}
            poster={`/media/${c.id}.jpg`}
            muted
            loop
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            aria-label={c.label}
            aria-hidden={i !== active}
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-soft"
            style={{
              objectPosition: c.position,
              opacity: i === active ? 1 : 0,
              transform: i === active ? "scale(1)" : "scale(1.06)",
            }}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-4" style={{ gridTemplateColumns: `repeat(${clips.length}, 1fr)` }} role="tablist" aria-label="Braid clips">
        {clips.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className="group text-left"
          >
            <span className="relative block h-px w-full overflow-hidden bg-char/15">
              <span
                key={`${active}-${i}`}
                className="absolute inset-0 origin-left bg-char"
                style={{
                  transform: i < active ? "scaleX(1)" : "scaleX(0)",
                  animation: i === active && inView && !reduced ? `story ${DURATION}ms linear forwards` : undefined,
                  ...(i === active && (reduced || !inView) ? { transform: "scaleX(1)" } : {}),
                }}
              />
            </span>
            <span
              className={`mt-3 block text-sm transition-colors duration-200 ease-soft ${
                i === active ? "text-char" : "text-ash group-hover:text-char"
              }`}
            >
              {c.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
