import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Props = { href: string; variant?: "solid" | "outline"; className?: string; style?: CSSProperties; children: React.ReactNode };

/** Pass desktop placement through `style` (see dv()) and add the "desk desk-fs" classes via className. */
export function Button({ href, variant = "solid", className, style, children }: Props) {
  const cls = cn(
    "inline-flex h-11 items-center justify-center whitespace-nowrap rounded-pill px-6 text-base font-black uppercase leading-none text-reform-white transition-[filter] duration-200 hover:brightness-125 lg:p-0",
    variant === "solid" ? "bg-brand-gradient" : "btn-outline",
    className,
  );
  return /^https?:/.test(href) || href === "/app"
    ? <a href={href} className={cls} style={style} rel="noopener">{children}</a>
    : <Link href={href} className={cls} style={style}>{children}</Link>;
}
