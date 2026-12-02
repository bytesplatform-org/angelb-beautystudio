import type { MetadataRoute } from "next";
import { SITE } from "./data";
import { servicesContent } from "./services-content";

// Every page on the site, including the 10 her old sitemap listed, so Google keeps finding them.
// A fixed date keeps the sitemap static; update it when the content changes.
const updated = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/pricing", priority: 0.9 },
    { path: "/results", priority: 0.7 },
    ...servicesContent.map((s) => ({
      path: `/services/${s.slug}`,
      priority: s.slug === "braiding" ? 0.9 : 0.8,
    })),
    { path: "/legal/terms", priority: 0.2 },
    { path: "/legal/privacy", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${SITE}${p.path}`, lastModified: updated, priority: p.priority }));
}
