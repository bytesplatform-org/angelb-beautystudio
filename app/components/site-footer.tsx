import Link from "next/link";
import { EMAIL, INSTAGRAM, TIKTOK } from "../data";

/** The one footer every page ends with, on the dark booking section. */
export function SiteFooter({ className = "mt-28" }: { className?: string }) {
  return (
    <footer
      className={`${className} flex flex-wrap items-center justify-between gap-6 border-t border-ivory/10 pt-10 pb-12 text-sm text-ivory/55`}
    >
      <p>© 2026 AngelB Beauty Studio · Arlington, Texas</p>
      <div className="flex flex-wrap gap-6">
        <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ivory">
          {EMAIL}
        </a>
        <a href={INSTAGRAM} className="transition-colors hover:text-ivory">
          Instagram
        </a>
        <a href={TIKTOK} className="transition-colors hover:text-ivory">
          TikTok
        </a>
        <Link href="/legal/terms" className="transition-colors hover:text-ivory">
          Terms
        </Link>
        <Link href="/legal/privacy" className="transition-colors hover:text-ivory">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
