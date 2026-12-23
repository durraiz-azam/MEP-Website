"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  if (done) {
    return (
      <p className="text-sm text-steel">
        Thanks. Newsletter delivery is not connected yet, but the form is ready for launch.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="newsletter-email">
        Email
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Work email"
        className="w-full rounded-full border border-line bg-card px-4 py-2.5 outline-none focus:border-steel"
      />
      <button
        type="submit"
        className="rounded-full bg-steel px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink"
      >
        Subscribe
      </button>
    </form>
  );
}
