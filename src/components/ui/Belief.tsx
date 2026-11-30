import type { Belief as B } from "@/content/types";
import { site } from "@/content/site";

/** In-between line: one centred serif belief + mono attribution. */
export function Belief({ belief, compact = false }: { belief: B; compact?: boolean }) {
  return (
    <figure className={`reveal mx-auto max-w-3xl px-4 text-center ${compact ? "py-6" : "py-16 md:py-24"}`}>
      <blockquote className={`font-display text-fg ${compact ? "text-2xl" : "text-3xl md:text-[2.6rem]"} leading-tight`}>
        {belief.line}
      </blockquote>
      <figcaption className="label mt-4 text-faint">
        {site.beliefAttribution}
        {belief.n}
      </figcaption>
    </figure>
  );
}
