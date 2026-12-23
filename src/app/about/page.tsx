import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} and the engineering toolkit project.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">About {site.name}</h1>
      <div className="mt-6 space-y-4 leading-7">
        <p>
          {site.name} is a practical engineering knowledge site for MEP and building services work.
          The aim is simple: publish tools and guides that answer a real site or design problem more clearly than a generic summary.
        </p>
        <p>
          The launch library focuses on calculators, worked explanations, and downloadable checklists.
          Later versions can add more disciplines, premium templates, and saved project tools.
        </p>
        <p>
          Calculations on this site are educational and preliminary. They do not replace a qualified engineer, local codes, or manufacturer data.
        </p>
      </div>
    </div>
  );
}
