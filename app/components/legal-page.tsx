import Link from "next/link";
import type { CSSProperties } from "react";
import type { LegalBlock, LegalDoc } from "../legal-content";
import { BookBand } from "./book-band";
import { SmoothScroll } from "./motion";
import { SiteHeader } from "./site-header";
import { PHONE_DISPLAY, PHONE_TEL } from "../data";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "p") return <p>{block.text}</p>;
  return (
    <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
      <table className="w-full min-w-[560px] border-t border-char/15 text-left text-[15px]">
        <thead>
          <tr>
            {block.head.map((h) => (
              <th key={h} className="label border-b border-char/15 py-3 pr-6 font-normal text-ash">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-b border-char/10 align-top">
              {row.map((cell, i) => (
                <td key={i} className={`py-4 pr-6 ${i === 0 ? "font-medium text-char" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A long-form legal page: readable column, contents list on the side, booking band at the end. */
export function LegalPage({ doc, other }: { doc: LegalDoc; other: { label: string; href: string } }) {
  return (
    <div style={v({ "--d": "0.1s" })}>
      <SmoothScroll />
      <SiteHeader phone={PHONE_DISPLAY} phoneHref={PHONE_TEL} />
      <main className="bg-paper">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 pt-36 pb-28 md:px-[6vw] md:pt-44 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-32">
              <p className="label text-ash">On this page</p>
              <ol className="mt-4 grid gap-2.5 text-sm">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-ash transition-colors duration-150 ease-soft hover:text-char">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
              <Link href={other.href} className="mt-10 inline-block text-sm text-char underline decoration-char/30 underline-offset-4">
                {other.label}
              </Link>
            </nav>
          </aside>

          <article className="max-w-[46rem]">
            <h1 className="caps text-[clamp(48px,7vw,112px)] leading-[0.9]">{doc.title}</h1>
            <p className="mt-6 text-sm text-ash">Last updated: {doc.updated}</p>

            <div className="mt-12 space-y-5 text-base leading-[1.8] text-ash">
              {doc.intro.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>

            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-14 scroll-mt-28">
                {s.heading && <h2 className="caps text-[clamp(24px,2.2vw,32px)] text-char">{s.heading}</h2>}
                <div className="mt-5 space-y-5 text-base leading-[1.8] text-ash">
                  {s.blocks.map((b, i) => (
                    <Block key={i} block={b} />
                  ))}
                </div>
              </section>
            ))}

            <p className="mt-16 border-t border-char/15 pt-8 text-sm text-ash">
              See also our{" "}
              <Link href={other.href} className="text-char underline decoration-char/30 underline-offset-4">
                {other.label}
              </Link>
              .
            </p>
          </article>
        </div>
        <BookBand />
      </main>
    </div>
  );
}
