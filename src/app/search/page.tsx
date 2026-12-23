import type { Metadata } from "next";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search MEP Toolkit calculators, articles, and downloads.",
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Search</h1>
      <p className="mt-3 text-muted">Find a calculator, guide, or download.</p>
      <div className="mt-6">
        <SearchClient />
      </div>
    </div>
  );
}
