import { GradientText } from "@/components/ui/GradientText";
import { DotField } from "@/lib/desk";

export type LegalSection = { title: string; body: (string | string[])[] };

export function LegalPage({ title, accent, updated, intro, sections }: {
  title: string; accent: string; updated: string; intro: string | string[]; sections: LegalSection[];
}) {
  return (
    <section className="relative px-6 pb-24 pt-32 md:px-10 lg:px-[calc(100*var(--u))] lg:pb-[calc(140*var(--u))] lg:pt-[calc(160*var(--u))]">
      <DotField edge="top" />
      <div className="relative flex flex-col gap-10 lg:gap-[calc(60*var(--u))]">
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-display font-black uppercase leading-[0.807]">
            {title} <GradientText>{accent}</GradientText>
          </h1>
          <p className="text-base font-semibold text-reform-white/70 md:text-lg">Last updated {updated}</p>
        </div>
        <article className="surface-panel mx-auto flex w-full max-w-5xl flex-col gap-10 rounded-card p-6 md:p-10 lg:p-[calc(56*var(--u))]">
          {[intro].flat().map((p) => <p key={p} className="text-base font-semibold leading-[1.6] md:text-lg">{p}</p>)}
          {sections.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-3">
              <h2 className="text-xl font-black uppercase leading-tight md:text-2xl">
                <span className="text-brand-gradient">{i + 1}.</span> {s.title}
              </h2>
              {s.body.map((p) => Array.isArray(p) ? (
                <ul key={p.join()} className="flex list-disc flex-col gap-1 pl-6 text-base font-normal leading-[1.6] text-reform-white/80 md:text-lg">
                  {p.map((li) => <li key={li}>{li}</li>)}
                </ul>
              ) : (
                <p key={p} className="text-base font-normal leading-[1.6] text-reform-white/80 md:text-lg">{p}</p>
              ))}
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
