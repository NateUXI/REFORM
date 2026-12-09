import fs from "node:fs";
import path from "node:path";

export type Entry = { text: string; details: string[] };
export type Category = { id: string; title: string; entries: Entry[] };

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Each "###" heading is a category; "-" bullets are rows, and indented "-" bullets under a row become its expandable details. */
export function parseHandbook(md: string): Category[] {
  const cats = new Map<string, Category>();
  let current: Category | undefined;
  for (const raw of md.split(/\r?\n/)) {
    const h = /^###\s+(.+)$/.exec(raw.trim());
    if (h) {
      const title = h[1].trim();
      const id = slug(title);
      current = cats.get(id) ?? { id, title, entries: [] };
      cats.set(id, current);
      continue;
    }
    if (!current) continue;
    const sub = /^\s+[-*]\s+(.+)$/.exec(raw);
    if (sub) { current.entries.at(-1)?.details.push(sub[1].trim()); continue; }
    const b = /^[-*]\s+(.+)$/.exec(raw);
    if (b) current.entries.push({ text: b[1].trim(), details: [] });
  }
  return [...cats.values()];
}

export function loadHandbookCategories(): Category[] {
  const file = path.join(process.cwd(), "src", "content", "handbook.md");
  return parseHandbook(fs.readFileSync(file, "utf8"));
}
