"use client";

import { CONSENT_KEY } from "@/lib/analytics";

export function PrivacyReset({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {}
        window.dispatchEvent(new Event("open-consent"));
      }}
      className="mt-8 min-h-11 rounded-md border border-line-strong px-4 text-fg transition hover:border-accent-line hover:text-accent"
    >
      {label}
    </button>
  );
}
