import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/mastermind",
    "/results",
    "/faq",
    "/insights",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${base}/insights/${article.slug}`,
    lastModified: article.updatedAt
      ? new Date(article.updatedAt)
      : now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...articleRoutes];
}
