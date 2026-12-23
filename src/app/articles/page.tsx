import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/content/articles";
import { categories } from "@/lib/content/categories";

export const metadata: Metadata = {
  title: "Engineering articles",
  description: "Practical MEP guides for electrical, HVAC, plumbing, fire, QA/QC, and site teams.",
};

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Articles</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Evergreen guides written around real site and design problems, with links to the matching calculator or checklist.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/articles/${category.slug}`}
            className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-steel"
          >
            {category.name}
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={`${article.category}-${article.slug}`}
            href={`/articles/${article.category}/${article.slug}`}
            className="rounded-2xl border border-line bg-card p-5 hover:border-steel"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-copper">
              {article.category}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{article.title}</h2>
            <p className="mt-2 text-sm text-muted">{article.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
