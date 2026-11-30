import { Rich } from "./Rich";

export function MetricChip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-accent-line bg-accent-soft px-2.5 py-1 font-mono text-[0.72rem] leading-tight text-accent">
      <Rich text={children} />
    </span>
  );
}

export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 text-[0.78rem] text-muted">
      <Rich text={children} />
    </span>
  );
}
