import type { MetadataRoute } from "next";
import { WORK_PROJECTS } from "@/data/ourel";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ourelads.com";
  const routes = ["", "/work", "/services", "/about", "/testimonials", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = WORK_PROJECTS.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...projectRoutes];
}
