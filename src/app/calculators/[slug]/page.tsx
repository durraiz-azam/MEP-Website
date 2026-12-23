import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorWidget } from "@/components/calculators/CalculatorWidgets";
import { JsonLd } from "@/components/JsonLd";
import { getArticle } from "@/lib/content/articles";
import { calculators, getCalculator } from "@/lib/content/calculators";
import { getDownload } from "@/lib/content/downloads";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return calculators.map((calculator) => ({ slug: calculator.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) return {};
  return {
    title: calculator.name,
    description: calculator.summary,
  };
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: calculator.name,
          applicationCategory: "EngineeringApplication",
          operatingSystem: "Web",
          description: calculator.summary,
          url: `${site.url}/calculators/${calculator.slug}`,
        }}
      />
      <p className="text-sm text-muted">
        <Link href="/calculators">Calculators</Link> / {calculator.name}
      </p>
      <h1 className="mt-3 text-3xl font-semibold">{calculator.name}</h1>
      <p className="mt-3 max-w-3xl text-muted">{calculator.summary}</p>

      <div className="mt-8">
        <CalculatorWidget slug={calculator.slug} />
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-semibold">Formula used</h2>
          <p className="mt-3 font-mono text-sm leading-6">{calculator.formula}</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-semibold">Worked example</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{calculator.example}</p>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-semibold">Notes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            {calculator.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-semibold">Common mistakes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            {calculator.mistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <Related
          title="Related articles"
          items={calculator.relatedArticles.map((item) => {
            const article = getArticle(item.category, item.slug);
            return article
              ? { href: `/articles/${article.category}/${article.slug}`, label: article.title }
              : null;
          })}
        />
        <Related
          title="Related calculators"
          items={calculator.relatedCalculators.map((relatedSlug) => {
            const related = getCalculator(relatedSlug);
            return related
              ? { href: `/calculators/${related.slug}`, label: related.name }
              : null;
          })}
        />
        <Related
          title="Downloads"
          items={calculator.relatedDownloads.map((relatedSlug) => {
            const item = getDownload(relatedSlug);
            return item ? { href: `/downloads/${item.slug}`, label: item.title } : null;
          })}
        />
      </section>
    </div>
  );
}

function Related({
  title,
  items,
}: {
  title: string;
  items: Array<{ href: string; label: string } | null>;
}) {
  const visible = items.filter((item): item is { href: string; label: string } => item !== null);
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {visible.length === 0 ? <li className="text-muted">None yet</li> : null}
        {visible.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-steel hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
