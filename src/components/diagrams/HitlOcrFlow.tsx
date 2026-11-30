"use client";

import { Fragment, useState } from "react";
import { RotateCcw } from "lucide-react";
import { site } from "@/content/site";
import { FlowArrow, FlowNode } from "./FlowNode";

type Path = "high" | "low";

/** CS-1 flow: invoice → OCR → confidence check → (high) auto-match → approval → payable / (low) human review → feedback. */
export function HitlOcrFlow({ interactive = false }: { interactive?: boolean }) {
  const d = site.diagrams.hitl;
  const t = site.ai.hitlToggle;
  const [path, setPath] = useState<Path>("high");
  const showHigh = !interactive || path === "high";
  const showLow = !interactive || path === "low";

  const lane = (key: Path, on: boolean) => {
    const l = d[key];
    return (
      <div className={`rounded-lg border p-3 transition-opacity duration-300 md:p-4 ${on ? "border-line opacity-100" : "border-line/60 opacity-45"}`}>
        <p className={`label mb-3 text-[0.65rem] ${on ? "text-accent" : "text-faint"}`}>
          <span aria-hidden="true">{key === "high" ? "▲ " : "▼ "}</span>
          {l.label}
        </p>
        <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
          {l.steps.map((s, i) => (
            <Fragment key={s}>
              {i > 0 && <FlowArrow active={on} />}
              <FlowNode tone={on ? (i === l.steps.length - 1 ? "accent" : "default") : "dim"}>
                {i === l.steps.length - 1 && key === "low" && (
                  <RotateCcw className="mr-1.5 inline h-3.5 w-3.5 text-accent" aria-hidden="true" />
                )}
                {s}
              </FlowNode>
            </Fragment>
          ))}
        </div>
        {key === "low" && <p className="mt-3 font-mono text-[0.7rem] text-faint">↳ {d.rejoin}</p>}
      </div>
    );
  };

  return (
    <figure className="w-full">
      {interactive && (
        <div role="group" aria-label="Choose a path" className="mb-5 inline-flex rounded-md border border-line p-1">
          {(["high", "low"] as Path[]).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={path === p}
              onClick={() => setPath(p)}
              className={`min-h-11 rounded px-4 text-sm transition ${
                path === p ? "bg-accent-soft text-accent ring-1 ring-accent-line" : "text-muted hover:text-fg"
              }`}
            >
              {t[p]}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2 md:flex-row">
        {d.shared.map((s, i) => (
          <Fragment key={s}>
            {i > 0 && <FlowArrow />}
            <FlowNode tone={i === 2 ? "warn" : "default"}>{i === 2 ? `◇ ${s}` : s}</FlowNode>
          </Fragment>
        ))}
      </div>
      <div className="my-2 flex justify-center md:justify-end md:pr-[14%]" aria-hidden="true">
        <span className="h-6 w-px bg-line-strong" />
      </div>
      <div className="grid gap-3">
        {lane("high", showHigh)}
        {lane("low", showLow)}
      </div>
      {interactive && (
        <figcaption className="mt-4 text-sm text-muted" aria-live="polite">
          {site.ai.hitlCaption[path]}
        </figcaption>
      )}
    </figure>
  );
}
