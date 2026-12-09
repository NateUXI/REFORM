import Link from "next/link";
import { Fragment } from "react";
import { faq } from "@/content/faq";
import { links } from "@/config/site";

function Answer({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{handbook\}|\*\*[^*]+\*\*)/).map((part, i) => {
        if (part === "{handbook}") {
          return <Link key={i} href={links.handbook} className="text-brand-gradient font-bold underline underline-offset-4">handbook</Link>;
        }
        if (part.startsWith("**")) return <strong key={i} className="font-bold text-reform-white">{part.slice(2, -2)}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-24 px-6 pb-24 md:px-10 lg:px-[calc(100*var(--u))] lg:pb-[calc(140*var(--u))]">
      <h2 className="text-title font-black uppercase leading-none tracking-heading">FAQ</h2>
      <div className="mt-8 flex flex-col gap-10">
        {faq.map((s) => (
          <details key={s.title} open className="group">
            <summary className="menu-interactive flex cursor-pointer list-none items-center justify-between gap-4 rounded-tile px-5 py-3 text-xl font-black uppercase md:text-2xl [&::-webkit-details-marker]:hidden">
              {s.title}
              <svg viewBox="0 0 12 12" fill="none" aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180">
                <path d="M2 4.5 6 8.5l4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="surface-panel mt-4 flex flex-col gap-2 rounded-card p-3">
              {s.items.map((it) => (
                <details key={it.q} className="group/item rounded-tile bg-reform-black/70 px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
                    {it.q}
                    <svg viewBox="0 0 12 12" fill="none" aria-hidden className="size-3 shrink-0 transition-transform duration-200 group-open/item:rotate-180">
                      <path d="M2 4.5 6 8.5l4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-base font-normal leading-[1.5] text-reform-white/80">
                    <Answer text={it.a} />
                  </p>
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
