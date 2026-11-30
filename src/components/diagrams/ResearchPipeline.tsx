import { Fragment } from "react";
import { site } from "@/content/site";
import { FlowArrow, FlowNode } from "./FlowNode";

export function ResearchPipeline() {
  const steps = site.research.pipeline;
  return (
    <ol className="flex flex-col gap-2 md:flex-row" aria-label="Model pipeline">
      {steps.map((s, i) => (
        <Fragment key={s.label}>
          {i > 0 && <FlowArrow />}
          <li className="flex min-w-0 flex-1">
            <FlowNode tone={s.highlight ? "accent" : "default"} sub={s.note}>
              <span className={s.highlight ? "font-semibold text-accent" : ""}>{s.label}</span>
            </FlowNode>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
