import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Terms and Conditions</h1>
      <div className="mt-6 space-y-4 leading-7 text-ink/90">
        <p>
          By using {site.name} you agree to use the calculators, articles, and downloads for information and preliminary checking only.
        </p>
        <p>
          Content may be updated, corrected, or removed. Do not rely on a result for construction, procurement, or life-safety decisions without an independent engineering check.
        </p>
      </div>
    </div>
  );
}
