import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { absoluteUrl } from "@/lib/seo";

// lastModified must be a real edit date. priority and changeFrequency are ignored by Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
  }));
}
