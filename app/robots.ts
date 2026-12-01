import type { MetadataRoute } from "next";
import { SITE } from "./data";

// Matches her current robots.txt: allow everything and point to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
