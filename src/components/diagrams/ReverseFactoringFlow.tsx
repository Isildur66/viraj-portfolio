import { Fragment } from "react";
import { site } from "@/content/site";
import { FlowArrow, FlowNode } from "./FlowNode";

export function ReverseFactoringFlow() {
  const steps = site.diagrams.reverseFactoring;
  return (
    <figure className="w-full">
      <ol className="flex flex-col gap-2 md:flex-row">
        {steps.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && <FlowArrow />}
            <li className="flex min-w-0 flex-1">
              <FlowNode tone={s.actor === "Bank" ? "accent" : "default"} sub={`${i + 1} · ${s.actor}`}>
                {s.label}
              </FlowNode>
            </li>
          </Fragment>
        ))}
      </ol>
      <figcaption className="mt-3 rounded-md border border-dashed border-line-strong px-3 py-2 font-mono text-[0.7rem] text-faint">
        {site.diagrams.reverseFactoringNote}
      </figcaption>
    </figure>
  );
}
