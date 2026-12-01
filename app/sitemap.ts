import type { MetadataRoute } from "next";
import { SITE } from "./data";
import { servicesContent } from "./services-content";

// The same 10 pages her current sitemap lists, so Google keeps finding them.
// A fixed date keeps the sitemap static; update it when the content changes.
const updated = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/pricing", priority: 0.9 },
    ...servicesContent.map((s) => ({
      path: `/services/${s.slug}`,
      priority: s.slug === "braiding" ? 0.9 : 0.8,
    })),
    { path: "/legal/terms", priority: 0.2 },
    { path: "/legal/privacy", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${SITE}${p.path}`, lastModified: updated, priority: p.priority }));
}
