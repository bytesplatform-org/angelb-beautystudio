"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Inertia scrolling for the whole page. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    return () => lenis.destroy();
  }, []);
  return null;
}

/**
 * A tall block that writes its scroll progress (0 → 1) into `--p`.
 * Put a `position: sticky` frame inside and drive transforms from `--p` in CSS.
 */
export function Scene({
  className = "",
  style,
  children,
  id,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} id={id} className={`scene ${className}`} style={style}>
      {children}
    </div>
  );
}

/** Sets `data-in` once the block scrolls into view, so CSS can play its entrance. */
export function Reveal({
  as: Tag = "div",
  className = "",
  children,
  threshold = 0.25,
}: {
  as?: "div" | "section" | "header";
  className?: string;
  children: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** One of Angel's clips: muted, looping, playing only while on screen. */
export function Clip({
  id,
  label,
  zoom = 1,
  position = "center",
  priority = false,
  className = "",
}: {
  id: string;
  label: string;
  /** Scale up to crop letterbox bars baked into some clips */
  zoom?: number;
  position?: string;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced()) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.1 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`clip ${className}`} style={{ "--z": zoom } as CSSProperties}>
      <video
        ref={ref}
        src={`/media/${id}.mp4`}
        poster={`/media/${id}.jpg`}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={label}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
