import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { PrivacyReset } from "./PrivacyReset";

export const metadata: Metadata = {
  title: `${site.privacy.title} — ${site.name}`,
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  const p = site.privacy;
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
      <Link href="/" className="font-mono text-sm text-muted hover:text-accent">
        {p.back}
      </Link>
      <h1 className="mt-8 font-display text-5xl text-fg">{p.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{p.body}</p>
      <PrivacyReset label={p.reset} />
    </main>
  );
}
