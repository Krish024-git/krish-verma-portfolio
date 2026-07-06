import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/skills", "/projects", "/research", "/resume", "/blog", "/achievements", "/contact"].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date()
  }));
}
