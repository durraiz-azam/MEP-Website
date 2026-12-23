import type { Metadata } from "next";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Disclaimer</h1>
      <div className="mt-6 space-y-4 leading-7 text-ink/90">
        <p>
          The calculators and guides on this site provide indicative results for education and early design discussion.
          They use simplified methods, typical material data, and assumed installation conditions.
        </p>
        <p>
          They are not a substitute for project specifications, local regulations, manufacturer data, or the judgement of a qualified engineer.
          Always verify inputs, units, and results before using them on a live project.
        </p>
        <p>
          The site owners are not liable for losses arising from the use of these tools or documents.
        </p>
      </div>
    </div>
  );
}
