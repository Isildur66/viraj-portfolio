import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Belief } from "../ui/Belief";
import { Tag } from "../ui/Chips";
import { Rich, visible } from "../ui/Rich";
import { HitlOcrFlow } from "../diagrams/HitlOcrFlow";

export function AIPrinciples() {
  const a = site.ai;
  const tools = visible(a.tools);
  return (
    <SectionView id="ai-ml" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.ai} />
      <ol className="grid gap-4 sm:grid-cols-2">
        {a.principles.map((p, i) => (
          <li key={p.title} className="reveal rounded-lg border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-line-strong">
            <p className="font-mono text-xs text-accent">0{i + 1}</p>
            <h3 className="mt-3 font-display text-[1.7rem] leading-tight text-fg">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">
              <Rich text={p.body} />
            </p>
            <p className="label mt-5 text-[0.64rem] text-faint">{p.source}</p>
          </li>
        ))}
      </ol>

      <Belief belief={site.beliefs.confident} />

      <div className="reveal rounded-lg border border-line bg-panel/60 p-4 sm:p-8">
        <h3 className="label mb-5 text-faint">{a.hitlTitle}</h3>
        <HitlOcrFlow interactive />
      </div>

      {tools.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="label mb-4 text-faint">{a.toolsTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
      )}
    </SectionView>
  );
}
