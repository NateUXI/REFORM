import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { loadLegalDoc } from "@/lib/legal";

export const metadata: Metadata = {
  title: "REFORM Terms & Conditions",
  description: "The terms and conditions for using REFORM.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const doc = loadLegalDoc("terms.md");
  return <LegalPage title="Terms &" accent="Conditions" updated={doc.updated} intro={doc.intro} sections={doc.sections} />;
}
