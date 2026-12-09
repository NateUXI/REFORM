import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

const pages: [string, number][] = [["/", 1], ["/download", 0.9], ["/handbook", 0.8], ["/support", 0.7], ["/terms", 0.3], ["/privacy", 0.3]];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority]) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), priority }));
}
