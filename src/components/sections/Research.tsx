import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { MetricChip } from "../ui/Chips";
import { Rich, isEmpty } from "../ui/Rich";
import { TrackedLink } from "../ui/TrackedLink";
import { ResearchPipeline } from "../diagrams/ResearchPipeline";

export function Research() {
  const r = site.research;
  const meta = [r.venue, r.publisher].filter((x) => !isEmpty(x));
  return (
    <SectionView id="research" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.research} />
      <article className="reveal rounded-lg border border-line bg-panel p-6 sm:p-10">
        <p className="label text-accent">
          {meta.map((m, i) => (
            <span key={i}>
              {i > 0 && " · "}
              <Rich text={m} />
            </span>
          ))}
        </p>
        <h3 className="mt-4 max-w-4xl font-display text-3xl leading-[1.1] text-fg sm:text-[2.6rem]">{r.title}</h3>
        {!isEmpty(r.authors) && (
          <p className="mt-3 font-mono text-sm text-faint">
            <Rich text={r.authors} />
          </p>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <p className="text-lg leading-relaxed text-muted">{r.summary}</p>
          <div className="rounded-md border border-line bg-bg/40 p-5">
            <p className="label text-faint">{r.contributionLabel}</p>
            <p className="mt-2 leading-relaxed text-fg">{r.contribution}</p>
          </div>
        </div>

        <div className="mt-10">
          <ResearchPipeline />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {r.chips.map((c) => (
            <MetricChip key={c}>{c}</MetricChip>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="label text-faint">{r.whyLabel}</p>
            <p className="mt-2 font-display text-2xl leading-snug text-fg">{r.why}</p>
          </div>
          <TrackedLink
            href={r.url}
            event="outbound_click"
            params={{ link_type: "research", url: r.url }}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md border border-accent-line px-5 text-accent transition hover:bg-accent-soft"
          >
            {r.cta.replace(" →", "")}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
        </div>
      </article>
    </SectionView>
  );
}
