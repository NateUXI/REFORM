import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-[1920px]">
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
}
