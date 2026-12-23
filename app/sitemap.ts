import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// lastModified must be a real edit date. priority and changeFrequency are ignored by Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified: site.homeUpdated }];
}
