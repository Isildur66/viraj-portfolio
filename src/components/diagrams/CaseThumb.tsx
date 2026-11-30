import type { DiagramId } from "@/content/types";

/** Small generated flow sketches used as case-study card thumbnails. Decorative. */
export function CaseThumb({ kind, className = "" }: { kind: DiagramId; className?: string }) {
  const box = (x: number, y: number, w = 44, accent = false) => (
    <rect
      x={x}
      y={y}
      width={w}
      height={22}
      rx={4}
      fill={accent ? "var(--accent-soft)" : "var(--panel)"}
      stroke={accent ? "var(--accent)" : "var(--line-strong)"}
    />
  );
  const line = (d: string, accent = false, dashed = false) => (
    <path
      d={d}
      fill="none"
      stroke={accent ? "var(--accent)" : "var(--line-strong)"}
      strokeWidth={1.25}
      strokeDasharray={dashed ? "3 3" : undefined}
    />
  );
  return (
    <svg viewBox="0 0 280 110" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      {kind === "hitl" && (
        <g>
          {box(8, 44)}
          {line("M52 55 H70")}
          {box(70, 44)}
          {line("M114 55 H128")}
          <path d="M140 43 L152 55 L140 67 L128 55 Z" fill="var(--panel-2)" stroke="var(--line-strong)" />
          {line("M152 55 C165 55 165 22 178 22", true)}
          {line("M152 55 C165 55 165 88 178 88")}
          {box(178, 11, 44, true)}
          {line("M222 22 H230", true)}
          {box(230, 11, 44, true)}
          {box(178, 77, 44)}
          {line("M200 99 C200 108 92 108 92 66", false, true)}
        </g>
      )}
      {kind === "reverse-factoring" && (
        <g>
          {box(20, 12, 56)}
          {box(204, 12, 56)}
          {box(112, 76, 56, true)}
          {line("M76 23 H204")}
          {line("M232 34 C232 60 190 87 168 87", true)}
          {line("M112 87 C80 87 48 60 48 34", true, true)}
          <circle cx="140" cy="23" r="3" fill="var(--accent)" />
        </g>
      )}
      {kind === "playbook" && (
        <g>
          <rect x="16" y="24" width="248" height="10" rx="3" fill="var(--panel-2)" stroke="var(--line-strong)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={16 + i * 41.3} y1="24" x2={16 + i * 41.3} y2="34" stroke="var(--line-strong)" />
          ))}
          <rect x="16" y="66" width="83" height="10" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
          {line("M16 44 V58", true)}
          {line("M264 44 C264 56 99 52 99 62", true, true)}
        </g>
      )}
      {kind === "poc" && (
        <g>
          {box(14, 44, 52)}
          {line("M66 55 H96")}
          <rect x="96" y="26" width="88" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="106" y={36 + i * 14} width={60 - i * 14} height="6" rx="2" fill="var(--accent)" opacity={0.5} />
          ))}
          {line("M184 55 H214", true)}
          {box(214, 44, 52, true)}
          <path d="M232 55 l5 5 l9 -10" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        </g>
      )}
      {kind === "ar" && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              {box(30, 8 + i * 25, 70)}
              {box(180, 8 + i * 25, 70, i !== 2)}
              {line(`M100 ${19 + i * 25} H180`, i !== 2, i === 2)}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
