"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, FileText, Mail } from "lucide-react";

function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.14h-4v-11Z" />
    </svg>
  );
}
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { SectionView } from "../ui/SectionView";
import { MoveLabel } from "../ui/MoveLabel";
import { Rich } from "../ui/Rich";

const ICONS = { email: Mail, linkedin: Linkedin, resume: FileText } as const;

export function Contact() {
  const s = site.sections.contact;
  const c = site.contact;
  const lines = s.headline.split(" / ");
  const [toast, setToast] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      track("email_copy");
      setToast(true);
      window.setTimeout(() => setToast(false), 2400);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <SectionView id="contact" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="reveal">
          <p className="label flex items-center gap-3 text-accent">
            <MoveLabel label={s.label} />
            <span aria-hidden="true" className="h-px w-10 bg-accent-line" />
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] text-fg sm:text-7xl">
            {lines.map((l, i) => (
              <span key={i} className={`block ${i === lines.length - 1 ? "italic text-accent" : ""}`}>
                {l}
              </span>
            ))}
          </h2>
          {s.intro && (
            <p className="mt-6 text-lg text-muted">
              <Rich text={s.intro} />
            </p>
          )}
        </div>

        <ul className="reveal self-end border-t border-line">
          {c.rows.map((r) => {
            const Icon = ICONS[r.kind];
            const isResume = r.kind === "resume";
            const external = r.kind !== "email";
            return (
              <li key={r.kind} className="flex items-stretch border-b border-line">
                <a
                  href={r.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() =>
                    isResume
                      ? track("resume_download", { location: "contact" })
                      : track("contact_click", { method: r.kind, location: "contact" })
                  }
                  className="group flex min-w-0 flex-1 items-center gap-4 py-6 pr-2 transition-colors hover:bg-panel/60 sm:px-3"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-line text-muted transition group-hover:border-accent-line group-hover:text-accent">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label block text-[0.65rem] text-faint">{r.label}</span>
                    <span className="mt-1 block truncate text-lg text-fg">{r.value}</span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
                {r.kind === "email" && (
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={c.copyLabel}
                    title={c.copyLabel}
                    className="my-auto ml-1 grid h-11 w-11 shrink-0 place-items-center rounded-md border border-line text-muted transition hover:border-accent-line hover:text-accent"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md border border-accent-line bg-panel px-4 py-3 text-sm text-fg shadow-lg transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {toast ? c.copyToast : ""}
      </div>
    </SectionView>
  );
}
