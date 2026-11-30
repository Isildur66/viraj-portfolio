"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { CONSENT_KEY, GA_ENABLED, updateConsent } from "@/lib/analytics";

export function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {}
    // In dev the banner still shows (so it can be tested) unless a choice is stored.
    const relevant = GA_ENABLED || process.env.NODE_ENV !== "production";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    if (relevant && !stored) setShow(true);
    const reopen = () => setShow(true);
    window.addEventListener("open-consent", reopen);
    return () => window.removeEventListener("open-consent", reopen);
  }, []);

  if (!show) return null;
  const c = site.consent;
  const choose = (v: "granted" | "denied") => {
    updateConsent(v);
    setShow(false);
  };
  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-xl flex-col gap-3 rounded-lg border border-line-strong bg-panel/95 p-4 text-sm shadow-2xl backdrop-blur sm:flex-row sm:items-center"
    >
      <p className="flex-1 text-muted">
        {c.text}{" "}
        <a href="/privacy/" className="text-accent underline underline-offset-2">
          {c.more}
        </a>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 rounded-md border border-line-strong px-4 text-fg transition hover:border-accent-line"
        >
          {c.decline}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 rounded-md bg-accent px-4 font-medium text-on-accent transition hover:bg-accent-strong"
        >
          {c.accept}
        </button>
      </div>
    </div>
  );
}
