"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-2xl border border-line bg-card p-6">
        Message captured locally. Connect an email service before public launch so enquiries are delivered.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-card p-6">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="name" required className="w-full rounded-xl border border-line px-3 py-2" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          className="w-full rounded-xl border border-line px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          className="w-full rounded-xl border border-line px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-steel px-5 py-2.5 text-sm font-semibold text-white"
      >
        Send message
      </button>
    </form>
  );
}
