"use client";

import { useEffect, useRef } from "react";
import { track } from "./analytics";

/** Fires `section_view` once, the first time ≥ 50% of the section (or of the viewport) is visible. */
export function useSectionView<T extends HTMLElement>(sectionId: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const vh = window.innerHeight;
          const visible = e.intersectionRect.height;
          const enough = e.intersectionRatio >= 0.5 || visible >= vh * 0.5;
          if (e.isIntersecting && enough && !fired) {
            fired = true;
            track("section_view", { section_id: sectionId });
            io.disconnect();
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sectionId]);
  return ref;
}
