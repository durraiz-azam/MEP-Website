import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { articles } from "@/lib/content/articles";
import { calculators } from "@/lib/content/calculators";
import { categories } from "@/lib/content/categories";
import { downloads } from "@/lib/content/downloads";
import { withBasePath } from "@/lib/paths";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-line bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">
              MEP and building services
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
              Practical engineering tools for people who still have to make the numbers work.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-paper/75">{site.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/calculators"
                className="rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-white"
              >
                Open calculators
              </Link>
              <Link
                href="/articles"
                className="rounded-full border border-paper/30 px-5 py-2.5 text-sm font-semibold"
              >
                Read guides
              </Link>
            </div>
          </div>
          <form action={withBasePath("/search")} className="rounded-3xl bg-paper p-6 text-ink">
            <p className="text-sm font-semibold">Search the toolkit</p>
            <input
              name="q"
              placeholder="Cable size, pump head, ITP..."
              className="mt-3 w-full rounded-xl border border-line px-3 py-2"
            />
            <button
              type="submit"
              className="mt-3 w-full rounded-full bg-steel px-4 py-2 text-sm font-semibold text-white"
            >
              Search
            </button>
            <p className="mt-4 text-sm text-muted">
              Launch set: {calculators.length} calculators, {articles.length} guides, {downloads.length} downloads.
            </p>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold">Featured calculators</h2>
          <Link href="/calculators" className="text-sm font-medium text-steel">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {calculators.map((calculator) => (
            <Link
              key={calculator.slug}
              href={`/calculators/${calculator.slug}`}
              className="rounded-2xl border border-line bg-card p-5 hover:border-steel"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-copper">
                {calculator.category}
              </p>
              <h3 className="mt-2 font-semibold">{calculator.name}</h3>
              <p className="mt-2 text-sm text-muted">{calculator.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">Categories</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/articles/${category.slug}`}
                className="rounded-2xl border border-line p-5 hover:border-steel"
              >
                <h3 className="font-semibold">{category.name}</h3>
                <p className="mt-2 text-sm text-muted">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2">
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Latest articles</h2>
            <Link href="/articles" className="text-sm font-medium text-steel">
              All articles
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {articles.slice(0, 5).map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.category}/${article.slug}`}
                className="block rounded-2xl border border-line bg-card p-4 hover:border-steel"
              >
                <p className="text-xs uppercase tracking-wide text-copper">{article.category}</p>
                <h3 className="mt-1 font-semibold">{article.title}</h3>
                <p className="mt-1 text-sm text-muted">{article.description}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Downloads</h2>
            <Link href="/downloads" className="text-sm font-medium text-steel">
              All downloads
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {downloads.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/downloads/${item.slug}`}
                className="block rounded-2xl border border-line bg-card p-4 hover:border-steel"
              >
                <p className="text-xs uppercase tracking-wide text-copper">{item.format}</p>
                <h3 className="mt-1 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">Get new calculators and site notes</h2>
          <p className="mt-2 max-w-2xl text-muted">
            A short list for engineers who want the next tool or checklist, not a daily newsletter.
          </p>
          <div className="mt-6 max-w-xl">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
