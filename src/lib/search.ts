import { articles } from "@/lib/content/articles";
import { calculators } from "@/lib/content/calculators";
import { downloads } from "@/lib/content/downloads";

export type SearchHit = {
  href: string;
  title: string;
  type: "Calculator" | "Article" | "Download";
  summary: string;
};

export function searchSite(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];

  for (const calculator of calculators) {
    const haystack = `${calculator.name} ${calculator.summary} ${calculator.category}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        href: `/calculators/${calculator.slug}`,
        title: calculator.name,
        type: "Calculator",
        summary: calculator.summary,
      });
    }
  }

  for (const article of articles) {
    const haystack = `${article.title} ${article.description} ${article.category}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        href: `/articles/${article.category}/${article.slug}`,
        title: article.title,
        type: "Article",
        summary: article.description,
      });
    }
  }

  for (const item of downloads) {
    const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        href: `/downloads/${item.slug}`,
        title: item.title,
        type: "Download",
        summary: item.description,
      });
    }
  }

  return hits;
}
