import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { DotField, dv } from "@/lib/desk";
import { links } from "@/config/site";

const T = 4245;
export function FinalCta() {
  return (
    <section className="stage relative isolate flex min-h-136 items-center justify-center overflow-hidden px-6 py-24 md:min-h-168 lg:block lg:p-0" style={{ "--sh": 1093 } as React.CSSProperties}>
      {/* Figma: Backest at 44% opacity, then three 1920x1080 layers (y+52) at 44% */}
      <div className="absolute inset-x-0 bottom-0 top-[calc(52*var(--u))] -z-10 opacity-[0.44] max-lg:top-0">
        <Image src="/images/CTA_Background2.png" alt="" fill sizes="1920px" className="object-cover" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[calc(52*var(--u))] -z-10 opacity-[0.44] max-lg:top-0">
        <Image src="/images/CTA_Background1.png" alt="" fill sizes="1920px" className="object-cover" />
      </div>
      <DotField edge="bottom" />
      <div className="relative z-0 text-center lg:contents">
        <h2 className="desk desk-fs flex items-center justify-center text-headline font-black uppercase leading-[0.894] tracking-heading lg:whitespace-nowrap filter-[drop-shadow(0_8px_30px_#000)_drop-shadow(0_3px_15px_#000)]" style={dv({ x: 327, y: 4644, w: 1265, h: 304, fs: 111 }, T)}>
          <span>Your next big idea<br className="max-lg:hidden" /> <GradientText>starts here</GradientText></span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:contents">
          <Button href={links.getReform} className="desk desk-fs" style={dv({ x: 630, y: 4952, w: 264.69, h: 78, fs: 32 }, T)}>Get REFORM</Button>
          <Button href={links.openInBrowser} variant="outline" className="desk desk-fs" style={dv({ x: 915.15, y: 4952, w: 372.1, h: 78, fs: 32, bw: 5.1 }, T)}>Open in browser</Button>
        </div>
      </div>
    </section>
  );
}
