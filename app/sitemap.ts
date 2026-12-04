import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/features", "/pricing", "/login", "/signup"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
