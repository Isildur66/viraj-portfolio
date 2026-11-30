"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { VLMark } from "./VLMark";
import { ThemeToggle } from "./ThemeToggle";
import { TrackedLink } from "./TrackedLink";

export function Nav() {
  const { nav } = site;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section in view
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [nav.links]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 rounded-sm">
          <VLMark size={30} />
          <span className="sr-only font-mono text-xs tracking-[0.14em] text-muted uppercase sm:not-sr-only">{site.name}</span>
        </a>

        <ul className="ml-auto hidden items-center gap-6 xl:flex">
          {nav.links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`label py-2 transition-colors hover:text-fg ${isActive ? "text-accent" : "text-muted"}`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 xl:ml-4">
          <span className="hidden items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3 py-1 font-mono text-[0.68rem] tracking-wide text-accent lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {nav.openPill}
          </span>
          <TrackedLink
            href={site.resume}
            event="resume_download"
            params={{ location: "nav" }}
            className="hidden h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-on-accent transition hover:bg-accent-strong sm:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            {nav.resumeLabel}
          </TrackedLink>
          <ThemeToggle label={nav.themeLabel} />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-line text-muted xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={nav.menuLabel}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg xl:hidden">
          <ul className="mx-auto max-w-[1240px] px-4 py-3 sm:px-6">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="label block border-b border-line py-4 text-muted hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4 pb-2 sm:hidden">
              <TrackedLink
                href={site.resume}
                event="resume_download"
                params={{ location: "nav" }}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-on-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                {nav.resumeLabel}
              </TrackedLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
