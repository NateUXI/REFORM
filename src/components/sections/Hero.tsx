"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { Art, DotField, dv, type Item } from "@/lib/desk";
import { links } from "@/config/site";

const T = 0;
// Cluster bounds in design px (from Figma node positions; PNG exports are @2x so size = natural / 2)
const box = { x: 927, y: 62, w: 992.5, h: 1005.5 };
const items: Item[] = [
  { src: "/images/Desktop_Screen_Hero.png", alt: "REFORM boards on desktop", x: 945, y: 62, w: 974.5, nw: 1949, nh: 1592, priority: true, className: "hero-art hero-art-1" },
  { src: "/images/Desktop_Screen_Square.png", alt: "", x: 927, y: 448, w: 179, nw: 358, nh: 439, className: "hero-art hero-art-2" },
  { src: "/images/Reform_Tilt.png", alt: "", x: 1100, y: 408, w: 460, nw: 665, nh: 867, className: "hero-art hero-art-4" },
  { src: "/images/Phone_Screen_Hero.png", alt: "REFORM boards on mobile", x: 1394, y: 407, w: 461.5, nw: 923, nh: 1321, priority: true, className: "hero-art hero-art-3" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      section.style.setProperty("--hero-scroll-offset", `${-Math.min(Math.max(window.scrollY, 0) * 0.08, 160)}px`);
    };
    const schedule = () => {
      if (motion.matches && !frame) frame = requestAnimationFrame(update);
    };
    const onMotionChange = () => {
      if (motion.matches) {
        schedule();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        section.style.removeProperty("--hero-scroll-offset");
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", onMotionChange);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", onMotionChange);
      cancelAnimationFrame(frame);
      section.style.removeProperty("--hero-scroll-offset");
    };
  }, []);

  return (
    <section ref={sectionRef} className="stage relative px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36 lg:p-0" style={{ "--sh": 1148 } as React.CSSProperties}>
      <DotField edge="top" />
      <div className="relative grid gap-8 md:gap-10 lg:contents">
        <div className="lg:contents">
          <h1 className="desk desk-fs flex items-center text-display font-black uppercase leading-[0.807] lg:whitespace-nowrap" style={dv({ x: 100, y: 211, w: 817, h: 401, fs: 126 }, T)}>
            <span>The infinite<br className="max-lg:hidden" /> canvas<br className="max-lg:hidden" /> for <GradientText>all</GradientText><br className="max-lg:hidden" /> <GradientText>designers</GradientText></span>
          </h1>
          <p className="desk desk-fs mt-4 max-w-lg text-body font-semibold leading-[1.28] lg:mt-0 lg:max-w-none" style={dv({ x: 100, y: 628, w: 817, h: 135, fs: 38 }, T)}>
            Organize your references anywhere, in any medium for all design scenarios with REFORM.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:contents">
            <Button href={links.getReform} className="desk desk-fs" style={dv({ x: 100, y: 803, w: 207, h: 61, fs: 25 }, T)}>Get REFORM</Button>
            <Button href={links.openInBrowser} variant="outline" className="desk desk-fs" style={dv({ x: 323, y: 803, w: 291, h: 61, fs: 25, bw: 4 }, T)}>Open in browser</Button>
          </div>
        </div>
        <Art box={box} items={items} className="desk mx-auto w-full max-w-xl md:max-w-2xl lg:max-w-none" style={dv({ x: box.x, y: box.y, w: box.w, h: box.h }, T)} />
      </div>
    </section>
  );
}
