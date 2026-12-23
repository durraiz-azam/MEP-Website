import type { Metadata } from "next";
import Link from "next/link";
import { calculators } from "@/lib/content/calculators";

export const metadata: Metadata = {
  title: "Engineering calculators",
  description: "Free MEP calculators for cables, motors, pipes, pumps, cooling load, ducts, and concrete.",
};

export default function CalculatorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Calculators</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Each tool shows the formula, a worked example, notes, and common mistakes. Results are for guidance and must be checked against the project specification.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {calculators.map((calculator) => (
          <Link
            key={calculator.slug}
            href={`/calculators/${calculator.slug}`}
            className="rounded-2xl border border-line bg-card p-5 hover:border-steel"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-copper">
              {calculator.category}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{calculator.name}</h2>
            <p className="mt-2 text-sm text-muted">{calculator.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
