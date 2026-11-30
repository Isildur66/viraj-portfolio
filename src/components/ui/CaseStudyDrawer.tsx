"use client";

import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { Rich, isEmpty, visible } from "./Rich";
import { MetricChip, Tag } from "./Chips";
import { Belief } from "./Belief";
import { HitlOcrFlow } from "../diagrams/HitlOcrFlow";
import { ReverseFactoringFlow } from "../diagrams/ReverseFactoringFlow";

const ORDER = [
  "problem",
  "role",
  "constraints",
  "options",
  "decision",
  "shipped",
  "measured",
  "outcome",
  "differently",
] as const;

function Body({ v }: { v: string | string[] }) {
  if (Array.isArray(v)) {
    return (
      <ul className="space-y-2">
        {visible(v).map((s, i) => (
          <li key={i} className="relative pl-5 leading-relaxed text-muted">
            <span aria-hidden="true" className="absolute top-[0.65em] left-0 h-1.5 w-1.5 bg-line-strong" />
            <Rich text={s} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p className="leading-relaxed text-muted">
      <Rich text={v} />
    </p>
  );
}

export function CaseStudyDrawer({ cs, onClose }: { cs: CaseStudy; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const titleId = `cs-title-${cs.id}`;
  const titles = site.caseBlockTitles;

  // focus, Esc, focus trap, scroll lock
  useEffect(() => {
    const panel = panelRef.current!;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const f = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  // read-complete
  useEffect(() => {
    const end = endRef.current;
    const root = scrollRef.current;
    if (!end || !root) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          track("case_study_read_complete", { case_id: cs.id });
          io.disconnect();
        }
      },
      { root, threshold: 1 },
    );
    io.observe(end);
    return () => io.disconnect();
  }, [cs.id]);

  return (
    <div className="fixed inset-0 z-50">
      <m.div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 flex w-full max-w-[780px] flex-col border-l border-line bg-bg shadow-2xl"
        initial={{ x: "6%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "6%", opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="flex h-16 shrink-0 items-center border-b border-line px-4 sm:px-8">
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm text-muted transition hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {site.caseStudyClose}
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain px-4 pt-8 pb-16 sm:px-8">
          <p className="label text-accent">
            {cs.category} · {cs.status}
          </p>
          <h2 id={titleId} className="mt-4 font-display text-4xl leading-[1.05] text-fg sm:text-5xl">
            {cs.title}
          </h2>
          <p className="mt-3 font-mono text-sm text-faint">{cs.company}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {cs.metrics.map((x) => (
              <MetricChip key={x}>{x}</MetricChip>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {cs.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <div className="mt-10 space-y-9">
            {ORDER.map((k) => {
              const v = cs.blocks[k];
              if (isEmpty(v)) return null;
              if (k === "decision") {
                return (
                  <div key={k}>
                    <section className="rounded-lg border border-accent-line bg-accent-soft p-5 sm:p-6">
                      <h3 className="label flex items-center gap-2 text-accent">
                        <span aria-hidden="true">■</span>
                        {titles.decision}
                      </h3>
                      <p className="mt-3 font-display text-2xl leading-snug text-fg">
                        <Rich text={v as string} />
                      </p>
                    </section>
                    {cs.belief && <Belief belief={cs.belief} compact />}
                  </div>
                );
              }
              return (
                <section key={k}>
                  <h3 className="label mb-3 text-faint">{titles[k]}</h3>
                  <Body v={v} />
                  {k === "shipped" && cs.diagram && (
                    <div className="mt-6 rounded-lg border border-line bg-panel/50 p-4 sm:p-5">
                      {cs.diagram === "hitl" ? <HitlOcrFlow /> : <ReverseFactoringFlow />}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          <div ref={endRef} className="mt-12 border-t border-line pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-muted transition hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {site.caseStudyClose}
            </button>
          </div>
        </div>
      </m.div>
    </div>
  );
}
