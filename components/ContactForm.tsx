"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const WEBHOOK = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK || "";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@3logiq.com";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-fg placeholder:text-mute/60 focus:border-brand focus:outline-none";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [token, setToken] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!SITE_KEY || !scriptReady || !widgetRef.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: SITE_KEY,
      theme: "dark",
      callback: (t: string) => setToken(t),
      "expired-callback": () => setToken(""),
    });
  }, [scriptReady]);

  // Without a webhook configured, fall back to the user's mail client.
  if (!WEBHOOK) {
    return (
      <div className="rounded-2xl border border-line bg-panel p-6">
        <p className="text-mute">Email us and we&apos;ll reply within one business day.</p>
        <a
          href={`mailto:${EMAIL}?subject=Project%20enquiry`}
          className="mt-4 inline-block rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand-600"
        >
          {EMAIL}
        </a>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.company_website) return; // honeypot
    if (SITE_KEY && !token) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken: token, source: "3logiq.com", page: location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    } finally {
      setToken("");
      window.turnstile?.reset(widgetId.current);
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
        <p className="font-medium text-emerald-200">Thanks. Your message is in.</p>
        <p className="mt-1 text-sm text-mute">We usually reply within one business day (Sri Lanka time, GMT+5:30).</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-line bg-panel p-5 sm:p-6">
      {SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="lazyOnload"
          onReady={() => setScriptReady(true)}
        />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Company <span className="sr-only">(optional)</span>
          <input name="company" maxLength={120} autoComplete="organization" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Country
          <select name="country" className={field} defaultValue="Sri Lanka">
            <option>Sri Lanka</option>
            <option>Australia</option>
            <option>United Arab Emirates</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        What do you need?
        <select name="topic" className={field} defaultValue="Custom software build">
          <option>Custom software build</option>
          <option>Question about a 3logiq product</option>
          <option>Partnership / investment</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">
        Message
        <textarea name="message" required rows={5} maxLength={4000} className={field} />
      </label>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {SITE_KEY && <div ref={widgetRef} className="min-h-[65px]" />}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-lg bg-brand px-5 py-2.5 font-medium text-white hover:bg-brand-600 disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        {state === "error" && (
          <p role="alert" className="text-sm text-red-300">
            That didn&apos;t go through. Complete the check above, or email{" "}
            <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
