"use client";

import type { ReactNode } from "react";
import { useSectionView } from "@/lib/useSectionView";

/** <section> wrapper that fires `section_view` the first time it is ≥ 50% visible. */
export function SectionView({
  id,
  className = "",
  children,
  labelledBy,
}: {
  id: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  const ref = useSectionView<HTMLElement>(id);
  return (
    <section id={id} ref={ref} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
