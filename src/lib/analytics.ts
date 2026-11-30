"use client";

import { sendGAEvent } from "@next/third-parties/google";

export type EventName =
  | "resume_download"
  | "contact_click"
  | "case_study_open"
  | "case_study_read_complete"
  | "section_view"
  | "outbound_click"
  | "theme_toggle"
  | "email_copy";

type Params = Record<string, string | number | boolean>;

import { CONSENT_KEY, GA_ENABLED } from "./ga";
export { CONSENT_KEY, GA_ENABLED, GA_ID } from "./ga";

/** Send a GA4 event. In dev (or without a GA ID) it only logs to the console. */
export function track(name: EventName, params: Params = {}) {
  if (!GA_ENABLED) {
    if (process.env.NODE_ENV !== "production") console.info("[analytics]", name, params);
    return;
  }
  try {
    sendGAEvent("event", name, params);
  } catch {
    /* analytics must never break the page */
  }
}


export function updateConsent(choice: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("consent", "update", { analytics_storage: choice });
}
