import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCategory } from "@/lib/content/articles";
import { categories, getCategory } from "@/lib/content/categories";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = getCategory(category);
  if (!item) return {};
  return { title: item.name, description: item.description };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const item = getCategory(category);
  if (!item) notFound();
  const list = getArticlesByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm text-muted">
        <Link href="/articles">Articles</Link> / {item.name}
      </p>
      <h1 className="mt-3 text-3xl font-semibold">{item.name}</h1>
      <p className="mt-3 max-w-3xl text-muted">{item.description}</p>
      <div className="mt-8 grid gap-4">
        {list.length === 0 ? (
          <p className="rounded-2xl border border-line bg-card p-5 text-muted">
            Guides for this category are being added. Use search or the calculator library in the meantime.
          </p>
        ) : null}
        {list.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${article.category}/${article.slug}`}
            className="rounded-2xl border border-line bg-card p-5 hover:border-steel"
          >
            <h2 className="text-xl font-semibold">{article.title}</h2>
            <p className="mt-2 text-sm text-muted">{article.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
