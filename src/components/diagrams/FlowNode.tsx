import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function FlowNode({
  children,
  tone = "default",
  sub,
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "dim" | "warn";
  sub?: string;
}) {
  const tones = {
    default: "border-line-strong bg-panel text-fg",
    accent: "border-accent-line bg-accent-soft text-fg",
    dim: "border-line bg-panel/40 text-faint",
    warn: "border-line-strong bg-panel-2 text-fg",
  } as const;
  return (
    <div className={`min-w-0 flex-1 rounded-md border px-3 py-2.5 text-sm leading-snug transition-colors duration-300 ${tones[tone]}`}>
      {sub && <span className="label mb-1 block text-[0.62rem] text-faint">{sub}</span>}
      {children}
    </div>
  );
}

export function FlowArrow({ active = true }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center self-center transition-colors duration-300 ${active ? "text-accent" : "text-line-strong"}`}
    >
      <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
    </span>
  );
}
