import fs from "node:fs";
import path from "node:path";
import type { LegalSection } from "@/components/ui/LegalPage";

/** "###" headings become numbered sections, consecutive "-" lines become a bullet list, and the text before the first heading is the intro. */
export function loadLegalDoc(file: string) {
  const md = fs.readFileSync(path.join(process.cwd(), "src", "content", file), "utf8");
  const sections: LegalSection[] = [];
  const introParts: string[] = [];
  let current: LegalSection | undefined;
  let list: string[] | undefined;

  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = /^###\s+(.+)$/.exec(line);
    if (heading) {
      current = { title: heading[1], body: [] };
      sections.push(current);
      list = undefined;
      continue;
    }
    if (!line || line.startsWith("# ")) { list = undefined; continue; }
    const bullet = /^[-*]\s+(.+)$/.exec(line);
    if (bullet) {
      if (!list) { list = []; current?.body.push(list); }
      list.push(bullet[1]);
      continue;
    }
    list = undefined;
    if (current) current.body.push(line);
    else introParts.push(line);
  }

  const iso = /effective as of (\d{4})-(\d{2})-(\d{2})/i.exec(md);
  const updated = iso
    ? new Date(Date.UTC(+iso[1], +iso[2] - 1, +iso[3])).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    : "";
  return { intro: introParts, sections, updated };
}
