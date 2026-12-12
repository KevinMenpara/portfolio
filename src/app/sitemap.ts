import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/content/profile";
import { getNotes } from "@/lib/notes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, priority: 1 },
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}/`, priority: 0.7 })),
    { url: `${siteUrl}/resume/`, priority: 0.8 },
    ...(getNotes().length
      ? [{ url: `${siteUrl}/notes/`, priority: 0.6 }, ...getNotes().map((n) => ({ url: `${siteUrl}/notes/${n.slug}/`, lastModified: n.date, priority: 0.6 }))]
      : []),
  ];
}
