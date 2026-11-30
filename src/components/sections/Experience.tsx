import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { MetricChip } from "../ui/Chips";
import { Rich, visible } from "../ui/Rich";

export function Experience() {
  return (
    <SectionView id="experience" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.experience} />
      <ol className="border-t border-line">
        {site.experience.map((j) => (
          <li
            key={j.company}
            className="reveal group grid gap-6 border-b border-line py-10 transition-colors hover:bg-panel/60 md:grid-cols-[150px_1fr] md:px-4 lg:grid-cols-[170px_1fr_240px] lg:gap-10"
          >
            <p className="font-mono text-sm text-faint">{j.dates}</p>
            <div>
              <h3 className="font-display text-4xl text-fg transition-colors group-hover:text-accent-strong">{j.company}</h3>
              <p className="mt-2 font-mono text-[0.8rem] text-accent">
                {[j.role, j.domain, j.location].filter(Boolean).join(" · ")}
              </p>
              <p className="mt-4 leading-relaxed text-fg">{j.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {visible(j.bullets).map((b, i) => (
                  <li key={i} className="relative pl-5 leading-relaxed text-muted">
                    <span aria-hidden="true" className="absolute top-[0.65em] left-0 h-1.5 w-1.5 bg-line-strong" />
                    <Rich text={b} />
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex flex-wrap content-start gap-2 md:col-start-2 lg:col-start-auto lg:flex-col lg:items-end" aria-label={`${j.company} highlights`}>
              {j.metrics.map((m) => (
                <li key={m}>
                  <MetricChip>{m}</MetricChip>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </SectionView>
  );
}
