import type { Metadata } from "next";
import { Handbook } from "@/components/ui/Handbook";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { DotField } from "@/lib/desk";
import { loadHandbookCategories } from "@/lib/handbook";
import { keybinds } from "@/content/keybinds";
import { links } from "@/config/site";

export const metadata: Metadata = {
  title: "REFORM Handbook",
  description: "Learn how to use REFORM: canvas modes, 3D references, syncing, sharing and keybinds.",
  alternates: { canonical: "/handbook" },
};

export default function HandbookPage() {
  return (
    <section className="relative px-6 pb-24 pt-32 md:px-10 lg:px-[calc(100*var(--u))] lg:pt-[calc(160*var(--u))]">
      <DotField edge="top" />
      <div className="relative flex flex-col gap-12 lg:gap-[calc(70*var(--u))]">
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-display font-black uppercase leading-[0.807]">
            The <GradientText>handbook</GradientText>
          </h1>
          <p className="max-w-2xl text-body font-semibold leading-[1.28]">
            Everything REFORM can do, organized by feature, plus the shortcuts to move faster.
          </p>
          <Button href={links.faq} variant="outline" className="h-12 min-w-52 text-base">Read the FAQ</Button>
        </div>
        <Handbook categories={loadHandbookCategories()} keybinds={keybinds} />
      </div>
    </section>
  );
}
