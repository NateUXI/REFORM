"use client";

import { useEffect, useRef } from "react";
import { GradientText } from "@/components/ui/GradientText";
import { Art, dv, type Item } from "@/lib/desk";
import { useViewportEntrance } from "@/lib/useViewportEntrance";

const T = 1704;
const box = { x: 0, y: 1742, w: 1313, h: 1033 };
const items: Item[] = [
  { src: "/images/3D_Desktop_Screen.png", alt: "A REFORM board with sketches, notes and a 3D model", x: 0, y: 1941, w: 1313, nw: 2626, nh: 1667, className: "three-d-art three-d-screen" },
  { src: "/images/3D_Mask.png", alt: "", x: 202, y: 1742, w: 833, nw: 1666, nh: 1806, className: "three-d-art three-d-mask" },
];

export function ThreeD() {
  const sectionRef = useRef<HTMLElement>(null);
  useViewportEntrance(sectionRef, ".three-d-art-group", ".three-d-screen", "0px 0px -15% 0px");

  useEffect(() => {
    const section = sectionRef.current;
    const art = section?.querySelector<HTMLElement>(".three-d-art-group");
    if (!section || !art) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = Math.max(window.innerHeight - art.getBoundingClientRect().top, 0);
      section.style.setProperty("--three-d-scroll-offset", `${-Math.min(distance * 0.08, 160)}px`);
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
        section.style.removeProperty("--three-d-scroll-offset");
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", onMotionChange);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", onMotionChange);
      cancelAnimationFrame(frame);
      section.style.removeProperty("--three-d-scroll-offset");
    };
  }, []);

  return (
    <section ref={sectionRef} className="stage px-6 py-12 md:px-10 md:py-16 lg:p-0" style={{ "--sh": 1088 } as React.CSSProperties}>
      <div className="grid gap-10 lg:contents">
        <div className="text-right lg:contents">
          <h2 className="desk desk-fs z-10 text-headline font-black uppercase leading-[0.807] tracking-heading lg:whitespace-nowrap lg:text-right" style={dv({ x: 1075, y: 1834.4, w: 739, h: 360, fs: 111 }, T)}>
            <span className="block">Your ideas</span>
            <span className="block">aren’t flat</span>
            <span className="block"><GradientText>Neither are</GradientText></span>
            <span className="block"><GradientText>we</GradientText></span>
          </h2>
          <p className="desk desk-fs z-10 ml-auto mt-4 max-w-md text-body font-semibold leading-[1.28] lg:mt-0 lg:max-w-none lg:text-right" style={dv({ x: 1256, y: 2201.4, w: 564, h: 245, fs: 38 }, T)}>
            Orbit 3D models. Find the best lighting. Keep sketches, images, and notes right beside it. All without leaving your board.
          </p>
        </div>
        <Art box={box} items={items} className="three-d-art-group desk -mx-6 md:-mx-10 lg:mx-0" style={dv({ x: box.x, y: box.y, w: box.w, h: box.h }, T)} />
      </div>
    </section>
  );
}
