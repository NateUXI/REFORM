import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ThreeD } from "@/components/sections/ThreeD";
import { MediaTypes } from "@/components/sections/MediaTypes";
import { Anywhere } from "@/components/sections/Anywhere";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-[1920px]">
      <main>
        <Hero />
        <About />
        <ThreeD />
        <MediaTypes />
        <Anywhere />
        <FinalCta />
      </main>
      <Footer />
      </div>
    </>
  );
}
