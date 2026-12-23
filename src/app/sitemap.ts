import type { MetadataRoute } from "next";
import { articles } from "@/lib/content/articles";
import { calculators } from "@/lib/content/calculators";
import { categories } from "@/lib/content/categories";
import { downloads } from "@/lib/content/downloads";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/calculators",
    "/articles",
    "/downloads",
    "/resources",
    "/search",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...categories.map((category) => ({
      url: `${site.url}/articles/${category.slug}`,
      lastModified: new Date(),
    })),
    ...articles.map((article) => ({
      url: `${site.url}/articles/${article.category}/${article.slug}`,
      lastModified: new Date(article.updated),
    })),
    ...calculators.map((calculator) => ({
      url: `${site.url}/calculators/${calculator.slug}`,
      lastModified: new Date(),
    })),
    ...downloads.map((item) => ({
      url: `${site.url}/downloads/${item.slug}`,
      lastModified: new Date(),
    })),
  ];
}
