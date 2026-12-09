import Image from "next/image";
import { dv } from "@/lib/desk";

const T = 1148;
export function About() {
  return (
    <section className="stage px-6 py-6 md:px-10 md:py-10 lg:p-0" style={{ "--sh": 556 } as React.CSSProperties}>
      <div className="surface-panel desk grid items-center gap-6 rounded-[2.5rem] p-8 shadow-[0_9px_7px_rgb(0_0_0/0.25),0_10px_65px_-9px_rgb(0_0_0/0.25)] md:grid-cols-[auto_1fr] md:gap-12 md:p-12 lg:block lg:rounded-[calc(60*var(--u))] lg:p-0" style={dv({ x: 100, y: 1148, w: 1714, h: 556 }, T)}>
        <Image src="/images/Reform_Icon_Outline.png" alt="REFORM logo" width={813} height={1021} sizes="264px" className="desk h-28 w-auto md:h-44 lg:h-auto" style={dv({ x: 105, y: 112, w: 264 })} />
        <div className="flex flex-col gap-5 lg:contents">
          <p className="desk desk-fs text-body font-semibold leading-[1.28]" style={dv({ x: 409, y: 112, w: 1196, h: 147, fs: 41 })}>
            REFORM is a image reference and organization app currently available on web and desktop for windows with an apple app store release planned for a future date.
          </p>
          <p className="desk desk-fs text-body font-semibold leading-[1.28]" style={dv({ x: 409, y: 292, w: 1216, h: 144, fs: 41 })}>
            Whether you’re a character designer, game developer, artist, or just feeling creative, REFORM is here so you can create wherever inspiration happens.
          </p>
        </div>
      </div>
    </section>
  );
}
