import type { Metadata } from "next";
import { formulas, glossary } from "@/lib/content/resources";

export const metadata: Metadata = {
  title: "Engineering resources",
  description: "Formulas, glossary terms, and reference notes for MEP calculations.",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Resources</h1>
      <p className="mt-3 max-w-3xl text-muted">
        Quick formulas and glossary terms used across the calculators and guides.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Formulas</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Formula</th>
                <th className="px-4 py-3 font-medium">Use</th>
              </tr>
            </thead>
            <tbody>
              {formulas.map((item) => (
                <tr key={item.name} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3 font-mono">{item.formula}</td>
                  <td className="px-4 py-3 text-muted">{item.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Glossary</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {glossary.map((item) => (
            <div key={item.term} className="rounded-2xl border border-line bg-card p-4">
              <h3 className="font-semibold">{item.term}</h3>
              <p className="mt-2 text-sm text-muted">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
