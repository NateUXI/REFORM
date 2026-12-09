import Image from "next/image";
import { dv } from "@/lib/desk";

const T = 2792;
const cards = [
  { title: "Images", body: "Support for most image types.", x: 156, tile: "image" },
  { title: "Text notes", body: "Keep track of your ideas with text notes within your reference space.", x: 769, tile: "note" },
  { title: "3D models", body: "Support for glb, obj, and stl files.", x: 1382, tile: "model" },
] as const;

export function MediaTypes() {
  return (
    <section className="stage px-6 py-10 md:px-10 lg:p-0" style={{ "--sh": 663 } as React.CSSProperties}>
      <ul className="mx-auto grid max-w-xs gap-6 md:max-w-none md:grid-cols-3 md:gap-8 lg:contents">
        {cards.map((c) => (
          <li key={c.title} className="desk" style={dv({ x: c.x, y: 2792, w: 382.28 }, T)}><Card {...c} /></li>
        ))}
      </ul>
    </section>
  );
}

/* All sizes are in cqw (% of card width), converted from the 382.28 x 559.7 Figma card, so it scales anywhere. */
function Card({ title, body, tile }: { title: string; body: string; tile: "image" | "note" | "model" }) {
  const tileCls = "absolute left-[5.8cqw] top-[5.66cqw] size-[88.4cqw] overflow-hidden rounded-[7.9cqw]";
  return (
    <article tabIndex={0} className="@container relative aspect-[382.28/559.7] rounded-[2.5cqw] transition-colors duration-200 hover:bg-linear-to-b hover:from-reform-blue hover:to-reform-green focus-visible:bg-linear-to-b focus-visible:from-reform-blue focus-visible:to-reform-green" style={{ containerType: "inline-size" }}>
      <div className={tileCls}>
        {tile === "image" && <Image src="/images/Element_Hover1.png" alt="Ink sketch of a character design" width={640} height={1112} sizes="340px" className="absolute left-[-7.03%] top-0 h-[151.87%] w-[113.91%] max-w-none object-cover object-top" />}
        {tile === "note" && <Image src="/images/Tile_TextNotes.png" alt="A text note on a REFORM board" width={489} height={489} sizes="340px" className="size-full object-cover" />}
        {tile === "model" && <Image src="/images/Tile_3DModels.png" alt="A 3D model preview" width={488} height={488} sizes="340px" className="size-full object-cover" />}
      </div>
      <h3 className="absolute left-[5.8cqw] top-[95.9cqw] w-[88.4cqw] text-[12.43cqw] font-black uppercase leading-none">{title}</h3>
      <p className="absolute left-[5.8cqw] top-[111.5cqw] w-[88.4cqw] text-[8cqw] font-semibold leading-[0.949]">{body}</p>
    </article>
  );
}
