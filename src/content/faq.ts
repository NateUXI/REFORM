// In answers, {handbook} renders as a gradient link to the handbook and **text** renders bold.
export type FaqItem = { q: string; a: string };
export type FaqSection = { title: string; items: FaqItem[] };

export const faq: FaqSection[] = [
  {
    title: "Product & Use Cases",
    items: [
      { q: "What is REFORM, and who is it built for?", a: "REFORM is a spatial reference and image boarding canvas built for visual worldbuilders like character designers, illustrators, writers, and TTRPG game masters. Instead of forcing your ideas into rigid folders or linear documents, REFORM gives you an open workspace to arrange references, notes, and visual inspiration side by side." },
      { q: "Why REFORM?", a: "REFORM combines a fast, fluid spatial canvas with structured worldbuilding tools and seamless syncing across devices. You get the freedom to lay out dense visual references without feeling boxed in by corporate flowchart tools or overly rigid folder systems. Everything stays fast, organized, and tailored around visual storytelling." },
      { q: "Can I use REFORM for projects outside of character design or TTRPGs?", a: "Yes. While the features are built around visual storytelling and character development, the spatial canvas works just as well for UI and UX moodboarding, game art direction, graphic design research, and general visual brainstorming." },
    ],
  },
  {
    title: "Platforms, Syncing & Accounts",
    items: [
      { q: "Is there a desktop app, or is it browser only?", a: "Both. You can open REFORM directly in your web browser from any computer or install the dedicated desktop app. All your boards sync automatically between the web and desktop versions. Check the {handbook} for supported operating systems and installation steps." },
      { q: "How do I sign up, and what login options are supported?", a: "You can create an account and log in using Google, Discord, or your email address." },
      { q: "Does REFORM work offline?", a: "Yes. REFORM works offline and caches your board information locally so you can keep working without an internet connection. Once you reconnect, your changes sync automatically over WiFi or cellular data, depending on whichever preference you select in your settings." },
    ],
  },
  {
    title: "Canvas Features, Files & Performance",
    items: [
      { q: "What file types can I add to a board?", a: "You can drag and drop or paste images directly from your clipboard in PNG, JPG, WebP, and GIF formats, alongside rich text notes and spatial layout groups. See the {handbook} for the full list of supported media formats and file size details." },
      { q: "Will REFORM compress my high resolution reference sheets?", a: "No. REFORM preserves sharp details on high resolution character sheets and turnaround art so you can zoom in closely on linework, textures, and color palettes without muddiness. Read the {handbook} for technical details on how image rendering and resolution scaling work." },
      { q: "Can I export or back up my boards?", a: "Yes. You can export your boards at any time using the export feature found in the settings panel so you always have local backups of your work. Check the {handbook} for a full breakdown of available export formats." },
    ],
  },
  {
    title: "Privacy, Ownership & Pricing",
    items: [
      { q: "Who owns the artwork and writing I upload?", a: "You do. You keep full copyright and ownership rights to everything you upload or create in REFORM. **We never scrape, sell, or use your boards or uploaded images to train generative AI models.**" },
      { q: "Are my boards private by default?", a: "Yes. Every board you create is private to your account by default. Native sharing is planned for a later update, so for now you can share your work with clients, art directors, or your TTRPG party using the export feature found in the settings panel." },
      { q: "Is REFORM free?", a: "Yes. REFORM is currently free to use. Larger storage caps and expanded plans are planned for the future." },
    ],
  },
];
