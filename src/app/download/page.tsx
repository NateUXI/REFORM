import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { DotField } from "@/lib/desk";
import { links } from "@/config/site";

export const metadata: Metadata = {
  title: "Download REFORM",
  description: "Download the REFORM desktop app for Windows, or try REFORM in your browser.",
  alternates: { canonical: "/download" },
};

const cta = "h-14 px-10 pt-[0.12em] text-lg lg:h-16 lg:px-14 lg:pt-[0.12em] lg:text-xl";

const tiles = { left: [1, 2, 3], right: [4, 5, 6] };

// Fade runs across the column: faint at the screen edge, most opaque toward the center.
function TileColumn({ side }: { side: "left" | "right" }) {
  const mask = `linear-gradient(to ${side === "left" ? "right" : "left"}, rgba(0,0,0,0), rgba(0,0,0,0.7))`;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 flex-col gap-[calc(60*var(--u))] lg:flex ${side === "left" ? "left-[calc(20*var(--u))]" : "right-[calc(20*var(--u))]"}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {tiles[side].map((n, i) => (
        <Image
          key={n} src={`/images/Desktop_Tab_${n}.png`} alt="" width={598} height={598} sizes="240px"
          className="download-tile w-[calc(285*var(--u))] rounded-[12%] brightness-100"
          style={{ "--i": i } as CSSProperties}
        />
      ))}
    </div>
  );
}

export default function DownloadPage() {
  return (
    <section className="relative flex min-h-[44rem] flex-col items-center justify-center gap-16 overflow-hidden px-6 pb-20 pt-36 text-center md:px-10 lg:min-h-[calc(1080*var(--u))] lg:gap-[calc(110*var(--u))] lg:pt-[calc(160*var(--u))]">
      <DotField edge="top" />
      <TileColumn side="left" />
      <TileColumn side="right" />
      <div className="relative flex flex-col items-center gap-6 lg:gap-8">
        <h1 className="text-display font-black uppercase leading-[0.807]">
          Download <GradientText>REFORM</GradientText>
        </h1>
        <p className="max-w-3xl text-body font-semibold leading-[1.28]">
          Download for Windows. Use the REFORM desktop app for the best design experience with the most features.
        </p>
        <Button href={links.downloadSuccess} className={`mt-2 ${cta}`}>Download for Windows</Button>
      </div>
      <div className="relative flex flex-col items-center gap-4">
        <p className="max-w-md text-base font-semibold leading-[1.28] text-reform-white/80 md:text-lg">
          Just want to test out the waters? REFORM is available to use in browser.
        </p>
        <Button href={links.openInBrowser} variant="outline" className="h-11 min-w-52 text-base">Open in browser</Button>
      </div>
    </section>
  );
}
