import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// One open group: search and AI crawlers may read everything public.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
