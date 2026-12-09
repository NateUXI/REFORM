import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { Faq } from "@/components/ui/Faq";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { DotField } from "@/lib/desk";
import { links } from "@/config/site";

export const metadata: Metadata = {
  title: "REFORM Support & FAQ",
  description: "Contact REFORM support, report a bug, suggest a feature, or read answers to common questions.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <>
    <section className="relative flex min-h-[44rem] items-center px-6 pb-20 pt-32 md:px-10 lg:min-h-[calc(1080*var(--u))] lg:px-[calc(100*var(--u))] lg:pt-[calc(140*var(--u))]">
      <DotField edge="top" />
      <div className="relative grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-[calc(80*var(--u))]">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-display font-black uppercase leading-[0.807]">
            Have a <GradientText>question</GradientText> or <GradientText>concern?</GradientText>
          </h1>
          <p className="max-w-xl text-body font-semibold leading-[1.28]">
            Want to report a bug or suggest a feature for the future? Send us a message and we’ll get back to you.
          </p>
          <p className="text-base font-semibold text-reform-white/80 md:text-lg">
            Prefer email? Reach us at{" "}
            <a href={`mailto:${links.contactEmail}`} className="text-brand-gradient underline-offset-4 hover:underline">{links.contactEmail}</a>
          </p>
          <Button href={links.faq} variant="outline" className="mt-2 h-14 min-w-64 text-lg">Read the FAQ</Button>
        </div>
        <ContactForm />
      </div>
    </section>
      <Faq />
    </>
  );
}
