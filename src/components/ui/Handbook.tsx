"use client";
import { useEffect, useMemo, useState } from "react";
import type { Category } from "@/lib/handbook";
import type { Keybind } from "@/content/keybinds";

const KEYBINDS_ID = "keybinds";

function Row({ text, details }: { text: string; details: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="rounded-tile bg-reform-black/70 px-5 py-4 text-base font-semibold leading-[1.4] md:text-lg">
      <div className="flex items-center justify-between gap-4">
        <span className="min-w-0">{text}</span>
        {details.length > 0 && (
          <button
            onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Hide details" : "Show details"}
            className="menu-interactive grid size-9 shrink-0 place-items-center rounded-full bg-reform-dark"
          >
            <svg viewBox="0 0 12 12" fill="none" aria-hidden className={`size-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
              <path d="M2 4.5 6 8.5l4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
      {open && (
        <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-base font-normal text-reform-white/80">
          {details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      )}
    </li>
  );
}

export function Handbook({ categories, keybinds }: { categories: Category[]; keybinds: Keybind[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    const cats = categories
      .map((c) => (!q || c.title.toLowerCase().includes(q) ? c : { ...c, entries: c.entries.filter((e) => [e.text, ...e.details].join(" ").toLowerCase().includes(q)) }))
      .filter((c) => c.entries.length > 0);
    const keys = keybinds.filter((k) => !q || "keybinds".includes(q) || k.action.toLowerCase().includes(q) || [...(k.keys ?? []), k.gesture ?? ""].join(" ").toLowerCase().includes(q));
    return { cats, keys };
  }, [categories, keybinds, q]);

  const ids = useMemo(() => [...visible.cats.map((c) => c.id), ...(visible.keys.length ? [KEYBINDS_ID] : [])], [visible]);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || !("IntersectionObserver" in window)) return;
    setActive((a) => (ids.includes(a) ? a : ids[0]));
    const observer = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting);
      if (hit) setActive(hit.target.id);
    }, { rootMargin: "-15% 0px -70% 0px" });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  const go = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const nav = (id: string, label: string) => (
    <li key={id}>
      <button
        onClick={() => go(id)}
        aria-current={active === id ? "true" : undefined}
        className={`menu-interactive w-full rounded-pill px-5 py-2.5 text-left text-base font-black uppercase leading-none ${active === id ? "bg-brand-gradient text-reform-white" : "border border-reform-border bg-reform-black/60 hover:text-reform-white"}`}
      >
        {label}
      </button>
    </li>
  );

  const empty = ids.length === 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-[calc(80*var(--u))]">
      <aside className="flex flex-col gap-5 lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start">
        <input
          type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search the handbook" placeholder="Search the handbook"
          className="w-full rounded-pill border border-reform-border bg-reform-black/60 px-5 py-3 text-base font-semibold text-reform-white placeholder:text-reform-white/40 focus-visible:border-reform-blue focus-visible:outline-none"
        />
        <nav aria-label="Handbook categories" className="min-h-0 overflow-y-auto">
          <ul className="flex flex-col gap-2">
            {visible.cats.map((c) => nav(c.id, c.title))}
            {visible.keys.length > 0 && nav(KEYBINDS_ID, "Keybinds")}
          </ul>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-col gap-12">
        {empty && <p className="text-body font-semibold text-reform-white/70">No results for “{query}”.</p>}
        {visible.cats.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-8">
            <h2 className="text-title font-black uppercase leading-none tracking-heading">{c.title}</h2>
            <ul className="surface-panel mt-5 flex flex-col gap-2 rounded-card p-3">
              {c.entries.map((e) => <Row key={e.text} text={e.text} details={e.details} />)}
            </ul>
          </section>
        ))}
        {visible.keys.length > 0 && (
          <section id={KEYBINDS_ID} className="scroll-mt-8">
            <h2 className="text-title font-black uppercase leading-none tracking-heading">Keybinds</h2>
            <ul className="surface-panel mt-5 flex flex-col gap-2 rounded-card p-3">
              {visible.keys.map((k) => (
                <li key={k.action} className="flex flex-wrap items-center justify-between gap-3 rounded-tile bg-reform-black/70 px-5 py-4 text-base font-black uppercase md:text-lg">
                  <span>{k.action}</span>
                  <span className="flex flex-wrap items-center gap-2 normal-case">
                    {k.gesture && <span className="text-base font-semibold md:text-lg">{k.gesture}</span>}
                    {k.keys?.map((key) => (
                      <kbd key={key} className="rounded-lg bg-reform-dark px-3 py-1 text-xs font-black uppercase">{key}</kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
