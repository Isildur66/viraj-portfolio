"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { MetricChip } from "../ui/Chips";
import { CaseThumb } from "../diagrams/CaseThumb";

const DrawerHost = dynamic(() => import("../ui/DrawerHost"), { ssr: false });

const PREFIX = "#case/";

export function CaseStudies() {
  const list = site.caseStudies;
  const [openId, setOpenId] = useState<string | null>(null);
  const pushed = useRef(false);
  const current = useRef<string | null>(null);
  const scrollY = useRef(0);
  const opener = useRef<HTMLElement | null>(null);

  // Sync from URL hash (deep links + back/forward)
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash;
      const id = h.startsWith(PREFIX) ? h.slice(PREFIX.length) : null;
      const cs = id ? list.find((c) => c.id === id) : undefined;
      if (cs && current.current !== cs.id) track("case_study_open", { case_id: cs.id, case_title: cs.title });
      current.current = cs ? cs.id : null;
      setOpenId(current.current);
      if (!cs) pushed.current = false;
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [list]);

  // Return focus + scroll position on close
  useEffect(() => {
    if (openId) return;
    const el = opener.current;
    if (!el) return;
    opener.current = null;
    // after the browser's own fragment navigation has settled
    const id = window.setTimeout(() => {
      window.scrollTo({ top: scrollY.current, behavior: "instant" as ScrollBehavior });
      el.focus({ preventScroll: true });
    }, 30);
    return () => window.clearTimeout(id);
  }, [openId]);

  const open = (id: string, el: HTMLElement) => {
    opener.current = el;
    scrollY.current = window.scrollY;
    pushed.current = true;
    window.history.pushState(null, "", `#case/${id}`);
    window.dispatchEvent(new Event("popstate"));
  };

  const close = useCallback(() => {
    if (pushed.current) {
      window.history.back();
    } else {
      window.history.pushState(null, "", window.location.pathname + window.location.search + "#case-studies");
      current.current = null;
      setOpenId(null);
    }
  }, []);

  const active = list.find((c) => c.id === openId);
  const [everOpened, setEverOpened] = useState(false);
  if (active && !everOpened) setEverOpened(true);

  return (
    <SectionView id="case-studies" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.caseStudies} />
      <p className="label mb-6 flex items-center gap-2 text-faint">
        <span aria-hidden="true" className="text-accent">■</span>
        {site.caseStudyHint}
      </p>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((cs) => (
          <li key={cs.id} className={`reveal ${cs.featured ? "md:col-span-2 lg:row-span-2" : ""}`}>
            <button
              type="button"
              onClick={(e) => open(cs.id, e.currentTarget)}
              aria-haspopup="dialog"
              className={`group flex h-full w-full flex-col rounded-lg border text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-20px_rgba(0,0,0,0.6)] ${
                cs.featured ? "border-accent-line bg-panel" : "border-line bg-panel hover:border-line-strong"
              }`}
            >
              <div className={`border-b border-line bg-bg/40 ${cs.featured ? "px-6 py-8 lg:py-14" : "px-5 py-5"}`}>
                <CaseThumb kind={cs.thumb} className={`mx-auto w-full ${cs.featured ? "max-w-[520px]" : "max-w-[260px]"}`} />
              </div>
              <div className={`flex flex-1 flex-col ${cs.featured ? "p-6 sm:p-8" : "p-5"}`}>
                <p className="label text-[0.66rem] text-faint">
                  <span className="text-accent">{cs.category}</span> · {cs.status} · {cs.company}
                </p>
                <h3
                  className={`mt-3 font-display leading-[1.1] text-fg transition-colors group-hover:text-accent-strong ${
                    cs.featured ? "text-4xl sm:text-5xl" : "text-2xl"
                  }`}
                >
                  {cs.title}
                </h3>
                <p className={`mt-3 leading-relaxed text-muted ${cs.featured ? "text-lg" : "text-[0.95rem]"}`}>{cs.hook}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.metrics.map((x) => (
                    <MetricChip key={x}>{x}</MetricChip>
                  ))}
                </div>
                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <p className="font-mono text-[0.7rem] text-faint">{cs.tags.slice(0, cs.featured ? 5 : 3).join(" · ")}</p>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-accent">
                    <span className={cs.featured ? "" : "sr-only"}>{site.caseStudyCta.replace(" →", "")}</span>
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {everOpened && <DrawerHost active={active} onClose={close} />}
    </SectionView>
  );
}
