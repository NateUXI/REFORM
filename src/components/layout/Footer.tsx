import Image from "next/image";
import { links } from "@/config/site";
import { dv } from "@/lib/desk";

const T = 5338;
const pill = "desk desk-fs inline-flex items-center justify-center rounded-pill border border-reform-white bg-reform-black px-3 py-1 text-[0.625rem] font-black uppercase leading-none transition-colors hover:bg-reform-white/10 lg:p-0";

const quick: { title: string; items: [string, string][] }[] = [
  { title: "Product", items: [["Home", "/"], ["Download", links.download], ["Open in browser", links.openInBrowser]] },
  { title: "Resources", items: [["Handbook", links.handbook], ["Keybinds", `${links.handbook}#keybinds`], ["FAQ", links.faq]] },
  { title: "Support", items: [["Contact form", links.support], ["Email us", `mailto:${links.contactEmail}`]] },
];

export function Footer() {
  return (
    <footer className="stage bg-reform-black px-6 py-8 md:px-10 lg:p-0" style={{ "--sh": 198 } as React.CSSProperties}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:contents">
        <Image src="/images/Reform_Icon_Outline.png" alt="" width={813} height={1021} className="desk h-10 w-auto lg:h-auto" style={dv({ x: 74, y: 5386, w: 82 }, T)} />
        <span className="desk desk-fs flex items-center text-4xl font-black leading-none md:text-5xl" style={dv({ x: 178, y: 5375, w: 276, h: 79, fs: 63 }, T)}>REFORM</span>
        <nav aria-label="Legal" className="flex w-full gap-2 lg:contents">
          <a href={links.terms} className={pill} style={dv({ x: 178, y: 5454, w: 174, h: 33, fs: 13 }, T)}>Terms &amp; Conditions</a>
          <a href={links.privacy} className={pill} style={dv({ x: 364, y: 5454, w: 144, h: 33, fs: 13 }, T)}>Privacy Policy</a>
        </nav>
        <nav aria-label="Quick links" className="desk desk-fs mt-4 grid grid-cols-3 gap-6 lg:mt-2 lg:gap-[2.5em]" style={dv({ x: 1086, y: 5380, w: 760, h: 120, fs: 15 }, T)}>
          {quick.map((col) => (
            <div key={col.title} className="flex flex-col gap-2 lg:gap-[0.6em]">
              <span className="text-xs font-black uppercase leading-none lg:text-[1em]">
                <span className="text-brand-gradient">{col.title}</span>
              </span>
              {col.items.map(([label, href]) => (
                <a key={label} href={href} className="text-xs font-semibold leading-none text-reform-white/70 transition-colors hover:text-reform-white lg:text-[0.9em]">{label}</a>
              ))}
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
