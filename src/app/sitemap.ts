import type { MetadataRoute } from "next";
import { PORTFOLIO_ITEMS } from "@/data/saiStudio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://saidigitalstudio.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/work",
    "/films",
    "/services",
    "/packages",
    "/about",
    "/testimonials",
    "/contact",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.85,
  }));

  const workRoutes = PORTFOLIO_ITEMS.map((entry) => ({
    url: `${base}/work/${entry.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.72,
  }));

  return [...staticRoutes, ...workRoutes];
}
