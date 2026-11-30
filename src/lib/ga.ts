// Shared (server + client) GA settings. Not a "use client" module, so server components get real values.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const GA_ENABLED = process.env.NODE_ENV === "production" && GA_ID !== "";
export const CONSENT_KEY = "analytics-consent"; // "granted" | "denied"
