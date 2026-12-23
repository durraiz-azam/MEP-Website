import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Privacy Policy</h1>
      <div className="mt-6 space-y-4 leading-7 text-ink/90">
        <p>
          {site.name} currently collects only the information you type into the contact or newsletter forms.
          Those forms are not yet connected to an email or analytics service.
        </p>
        <p>
          After launch, standard server logs, analytics, and advertising tools may collect technical data such as pages viewed, browser type, and approximate location.
          This page will be updated before those tools are enabled.
        </p>
      </div>
    </div>
  );
}
