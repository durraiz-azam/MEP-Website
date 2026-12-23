import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { articles, getArticle } from "@/lib/content/articles";
import { getCalculator } from "@/lib/content/calculators";
import { getCategory } from "@/lib/content/categories";
import { getDownload } from "@/lib/content/downloads";
import { site } from "@/lib/site";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) return {};
  return { title: article.title, description: article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  const categoryInfo = getCategory(category);
  if (!article || !categoryInfo) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.published,
          dateModified: article.updated,
          author: { "@type": "Organization", name: site.name },
        }}
      />
      <p className="text-sm text-muted">
        <Link href="/articles">Articles</Link> /{" "}
        <Link href={`/articles/${categoryInfo.slug}`}>{categoryInfo.name}</Link>
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{article.title}</h1>
      <p className="mt-4 text-lg text-muted">{article.description}</p>
      <p className="mt-3 text-sm text-muted">
        Updated {article.updated} · {article.readingMinutes} min read
      </p>

      <div className="mt-10 space-y-8">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7 text-ink/90">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <div className="mt-4 space-y-4">
          {article.faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-line bg-card p-4">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-card p-4">
          <h2 className="font-semibold">Related calculators</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {article.relatedCalculators.map((relatedSlug) => {
              const calculator = getCalculator(relatedSlug);
              return calculator ? (
                <li key={calculator.slug}>
                  <Link href={`/calculators/${calculator.slug}`} className="text-steel hover:underline">
                    {calculator.name}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-card p-4">
          <h2 className="font-semibold">Downloads</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {article.relatedDownloads.map((relatedSlug) => {
              const item = getDownload(relatedSlug);
              return item ? (
                <li key={item.slug}>
                  <Link href={`/downloads/${item.slug}`} className="text-steel hover:underline">
                    {item.title}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>
    </article>
  );
}
