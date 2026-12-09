import Image from "next/image";
import type { CSSProperties } from "react";

/** Figma placement in design px (1920 frame). `top` is the section's own y so coordinates stay as-designed. */
export type Box = { x?: number; y?: number; w?: number; h?: number; fs?: number; bw?: number };

export function dv(b: Box, top = 0): CSSProperties {
  const v: Record<string, number | undefined> = {
    "--x": b.x, "--y": b.y === undefined ? undefined : b.y - top, "--w": b.w, "--h": b.h, "--fs": b.fs, "--bw": b.bw,
  };
  // Custom properties inherit, so unset ones must be reset or a child would pick up its parent's box.
  return Object.fromEntries(Object.entries(v).map(([k, n]) => [k, n === undefined ? "initial" : n])) as CSSProperties;
}

export type Item = { src: string; alt?: string; x: number; y: number; w: number; nw: number; nh: number; priority?: boolean; className?: string };

/** A cluster of layered art placed in % of its own box, so it scales identically at every breakpoint. */
export function Art({ box, items, className, style }: { box: { x: number; y: number; w: number; h: number }; items: Item[]; className?: string; style?: CSSProperties }) {
  return (
    <div className={`relative ${className ?? ""}`} style={{ aspectRatio: `${box.w} / ${box.h}`, ...style }}>
      {items.map((i) => (
        <Image
          key={i.src + i.x}
          src={i.src} alt={i.alt ?? ""} width={i.nw} height={i.nh} priority={i.priority}
          sizes={`${Math.round((i.w / box.w) * 100)}vw`}
          className={`absolute h-auto max-w-none ${i.className ?? ""}`}
          style={{ left: `${((i.x - box.x) / box.w) * 100}%`, top: `${((i.y - box.y) / box.h) * 100}%`, width: `${(i.w / box.w) * 100}%` }}
        />
      ))}
    </div>
  );
}

/** Soft dot grid that fades out, from Top_Dots / Bottom_Dots in the mock. */
export function DotField({ edge }: { edge: "top" | "bottom" }) {
  const dir = edge === "top" ? "to bottom" : "to top";
  return (
    <div
      aria-hidden
      className={`dots pointer-events-none absolute inset-x-0 ${edge === "top" ? "top-0" : "bottom-0"}`}
      style={{ height: "calc(1080 * var(--u))", minHeight: 320, maskImage: `linear-gradient(${dir}, #000, transparent)`, WebkitMaskImage: `linear-gradient(${dir}, #000, transparent)` }}
    />
  );
}
