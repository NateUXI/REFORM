import type { Metadata } from "next";
import Image from "next/image";
import { AutoDownload } from "@/components/ui/AutoDownload";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { DotField } from "@/lib/desk";
import { links } from "@/config/site";

export const metadata: Metadata = { title: "Thank you for choosing REFORM", robots: { index: false, follow: false } };

export default function DownloadSuccessPage() {
  return (
    <section className="relative isolate flex min-h-[40rem] items-center justify-center overflow-hidden px-6 pb-20 pt-36 text-center md:px-10 lg:min-h-[calc(1080*var(--u))]">
      <div className="absolute inset-0 -z-10 opacity-[0.44]">
        <Image src="/images/CTA_Background2.png" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 opacity-[0.44]">
        <Image src="/images/CTA_Background1.png" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <DotField edge="bottom" />
      <AutoDownload href={links.windowsInstaller} />
      <div className="relative flex flex-col items-center gap-6 lg:gap-8">
        <h1 className="max-w-5xl text-headline font-black uppercase leading-[0.894] tracking-heading filter-[drop-shadow(0_8px_30px_#000)_drop-shadow(0_3px_15px_#000)]">
          Thank you for choosing <GradientText>REFORM!</GradientText>
        </h1>
        <p className="text-base font-semibold leading-[1.28] md:text-lg lg:text-xl">
          Your download should begin shortly. If not,{" "}
          <a href={links.windowsInstaller} download className="text-brand-gradient underline-offset-4 hover:underline">click here</a>
        </p>
        <Button href={links.handbook} variant="outline" className="mt-2 h-14 min-w-64 text-lg lg:h-16 lg:text-xl">Read the handbook</Button>
      </div>
    </section>
  );
}
