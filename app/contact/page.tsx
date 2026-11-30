"use client";

import PhoneLink from '@/components/PhoneLink'
import { FormEvent, useState } from "react";
import CardShell from "@/components/CardShell";
import PageShell from "@/components/PageShell";
import SectionShell from "@/components/SectionShell";
import { getButtonClassName } from "@/components/ButtonLink";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Message failed.");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMessage("Your request didn’t go through. Please try again, or call 478-343-5252.");
    }
  }

  return (
    <PageShell>
      <SectionShell
        eyebrow="Contact"
        title="Request a free 20-minute review"
        description="Tell me what you want to improve. If you already have a website, you can include its address in your message."
        headingAs="h1"
      >
        <CardShell className="mb-8 border-teal-300/25 bg-teal-400/10 px-6 py-4">
          <p className="text-sm font-semibold text-teal-200">
            Start with a practical Syfernetics review. You will get a clear next-step recommendation before
            committing to a larger project.
          </p>
        </CardShell>

        <CardShell as="div" className="p-6 md:p-8">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-fg"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={120}
                required
                className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-slate-950 placeholder-slate-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-fg"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-slate-950 placeholder-slate-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                placeholder="you@example.com"
              />
            </div>

          </div>

          <div className="mt-6">
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-semibold text-fg"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              maxLength={4000}
              className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-slate-950 placeholder-slate-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
              placeholder="Tell me what you want to improve..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className={`${getButtonClassName("primary")} mt-6 disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {status === "sending" ? "Sending..." : "Request my free review"}
          </button>

          {status === "sent" && (
            <p className="mt-4 text-sm font-semibold text-accent" role="status">
              Your review request was sent.
            </p>
          )}

          {status === "error" && (
            <p className="mt-4 text-sm font-semibold text-red-400" role="alert">
              {errorMessage}
            </p>
          )}
        </form>
        </CardShell>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <CardShell className="p-4 text-slate-300">
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Call/Text
            </span>
            <PhoneLink className="mt-2 block text-lg font-semibold text-slate-100 transition hover:text-teal-100">
              478-343-5252
            </PhoneLink>
          </CardShell>
          <CardShell className="p-4 text-slate-300">
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Email
            </span>
            <a
              href="mailto:otis.duncan@syfernetics.com"
              className="mt-2 block text-lg font-semibold text-slate-100 transition hover:text-teal-100"
            >
              otis.duncan@syfernetics.com
            </a>
          </CardShell>
        </div>
      </SectionShell>
    </PageShell>
  );
}