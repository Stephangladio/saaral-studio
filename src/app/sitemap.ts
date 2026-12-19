import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { others } from "@/lib/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/weddings", "/birthdays", ...others.map((c) => c.href)].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}