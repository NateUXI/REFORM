"use client";

import { useRef } from "react";
import { GradientText } from "@/components/ui/GradientText";
import { Art, dv, type Item } from "@/lib/desk";
import { useViewportEntrance } from "@/lib/useViewportEntrance";

const T = 3455;
const box = { x: 574.7, y: 3461, w: 1312.3, h: 743 };
const items: Item[] = [
  { src: "/images/Cloud_Desktop_Fade.png", alt: "", x: 574.7, y: 3475, w: 993, nw: 1986, nh: 1416, className: "anywhere-cloud" },
  { src: "/images/Cloud_Graphic_Phone.png", alt: "REFORM on a phone above the clouds", x: 776, y: 3461, w: 1111, nw: 2222, nh: 1486 },
];

export function Anywhere() {
  const sectionRef = useRef<HTMLElement>(null);
  useViewportEntrance(sectionRef, ".anywhere-art-group", ".anywhere-cloud", "0px 0px -50% 0px");

  return (
    <section ref={sectionRef} className="stage px-6 py-12 md:px-10 md:py-16 lg:p-0" style={{ "--sh": 790 } as React.CSSProperties}>
      <div className="grid gap-10 lg:contents">
        <div className="relative z-10 lg:contents">
          <h2 className="desk desk-fs z-10 text-headline font-black uppercase leading-[0.807] tracking-heading lg:whitespace-nowrap" style={dv({ x: 100, y: 3508.4, w: 650, h: 368, fs: 111 }, T)}>
            Every<br />reference<br /><GradientText>any</GradientText><br /><GradientText>occasion</GradientText>
          </h2>
          <p className="desk desk-fs z-10 mt-4 max-w-md text-body font-semibold leading-[1.28] lg:mt-0 lg:max-w-none" style={dv({ x: 100, y: 3876.4, w: 802, h: 245, fs: 38 }, T)}>
            Your best references shouldn’t stay locked on your desktop. Access boards, capture ideas on the go, and keep every visual cue at your fingertips.
          </p>
        </div>
        <Art box={box} items={items} className="anywhere-art-group desk -mx-6 md:-mx-10 lg:mx-0" style={dv({ x: box.x, y: box.y, w: box.w, h: box.h }, T)} />
      </div>
    </section>
  );
}
