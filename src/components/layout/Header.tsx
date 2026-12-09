"use client";
import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { links } from "@/config/site";
import { dv } from "@/lib/desk";

const menu = [
  { label: "Download", href: links.download, icon: "export_icon" },
  { label: "Handbook", href: links.handbook, icon: "Forum_Icon" },
  { label: "Support", href: links.support, icon: "info" },
];

const pill = "bg-linear-to-l from-reform-black to-reform-dark border border-reform-border";

export function Header() {
  const [open, setOpen] = useState(false);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      {open && <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 cursor-default bg-reform-black/85" />}
      <header className="fixed inset-x-0 top-4 z-50 px-4 md:px-10 lg:relative lg:top-0 lg:p-0">
        {/* Nav pill: 1331 x 67 at y=50, centered (Figma Top Nav) */}
        <div className="desk desk-fixed z-50 relative mx-auto max-w-5xl lg:max-w-none" style={dv({ y: 50, w: 1331, h: 67 })}>
          <div className={`${pill} flex h-14 items-center justify-between rounded-pill pl-4 pr-2 shadow-[0_18px_11px_rgb(0_0_0/0.38)] md:h-16 md:pl-6 lg:h-full lg:pl-[calc(25*var(--u))] lg:pr-[calc(8*var(--u))]`}>
            <a href="/" aria-label="REFORM home" className="inline-flex items-center gap-2 lg:gap-[calc(14*var(--u))]">
              <Image src="/images/Reform_Icon_Outline.png" alt="" width={813} height={1021} className="h-6 w-auto md:h-7 lg:h-[calc(53*var(--u))]" />
              <span className="desk-fs text-xl font-black leading-none md:text-2xl" style={dv({ fs: 40 })}>REFORM</span>
            </a>
            <button
              aria-expanded={open} aria-controls={id} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}
              className="menu-interactive menu-toggle grid size-10 place-items-center rounded-full bg-linear-to-br from-reform-dark to-reform-border md:size-11 lg:size-[calc(51*var(--u))]"
            >
              {open ? <Icon name="cancel_icon" size={16} /> : (
                <svg viewBox="0 0 34 34" fill="none" aria-hidden className="w-[27px] md:w-[29px] lg:w-[calc(34*var(--u))]">
                  {[10, 16, 22].map((y) => <rect key={y} x="7" y={y} width="20" height="2.6" rx="1.3" fill="#fff" />)}
                </svg>
              )}
            </button>
          </div>
          {open && (
            <nav id={id} aria-label="Primary" className="absolute right-0 top-full mt-2 flex w-64 flex-col gap-2 md:w-72 lg:mt-[calc(13*var(--u))] lg:w-[calc(401*var(--u))] lg:gap-[calc(14*var(--u))]">
              {menu.map((m, index) => (
                <a key={m.label} href={m.href} className={`${pill} menu-interactive menu-option desk-fs flex h-12 items-center justify-between rounded-pill px-5 text-lg font-black uppercase leading-none md:h-14 lg:h-[calc(66*var(--u))] lg:px-[calc(40*var(--u))]`} style={{ ...dv({ fs: 36 }), animationDelay: `${index * 80}ms` }}>
                  {m.label}
                  <Icon name={m.icon} size={22} className="lg:h-[calc(36*var(--u))] lg:w-auto" />
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
