"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { searchSite } from "@/lib/search";

export function SearchClient() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchSite(query), [query]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
  }, []);

  return (
    <div>
      <label htmlFor="site-search" className="sr-only">
        Search the site
      </label>
      <input
        id="site-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search calculators, articles, and downloads"
        className="w-full rounded-2xl border border-line bg-card px-4 py-3 outline-none focus:border-steel"
      />
      <div className="mt-6 space-y-3">
        {query && results.length === 0 ? (
          <p className="text-muted">No matches yet. Try cable, pump, duct, or ITP.</p>
        ) : null}
        {results.map((hit) => (
          <Link
            key={hit.href}
            href={hit.href}
            className="block rounded-2xl border border-line bg-card p-4 hover:border-steel"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-copper">{hit.type}</p>
            <p className="mt-1 font-semibold">{hit.title}</p>
            <p className="mt-1 text-sm text-muted">{hit.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
