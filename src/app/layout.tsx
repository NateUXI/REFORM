import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["600", "900"], variable: "--font-inter", display: "swap" });

const description = "Organize your references anywhere, in any medium, for all design scenarios with REFORM.";

export const metadata: Metadata = {
  metadataBase: new URL("https://use-reform.com"),
  title: "REFORM | The infinite canvas for all designers",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: "REFORM", url: "/", title: "REFORM | The infinite canvas for all designers", description,
    images: [{ url: "/images/Desktop_Screen_Hero.png", alt: "REFORM canvas" }],
  },
  twitter: { card: "summary_large_image", title: "REFORM | The infinite canvas for all designers", description, images: ["/images/Desktop_Screen_Hero.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body>{children}</body>
    </html>
  );
}
