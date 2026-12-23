import type { Metadata } from "next";
import Link from "next/link";
import { downloads } from "@/lib/content/downloads";

export const metadata: Metadata = {
  title: "Engineering downloads",
  description: "Free checklists, templates, and calculation sheets for MEP and site teams.",
};

export default function DownloadsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Downloads</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Starter templates for schedules, inspections, and commissioning. Edit them to match the project specification.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {downloads.map((item) => (
          <Link
            key={item.slug}
            href={`/downloads/${item.slug}`}
            className="rounded-2xl border border-line bg-card p-5 hover:border-steel"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-copper">
              {item.category} · {item.format}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
