/** The VL chess-square mark: a tile split into four two-tone squares; V and L sit on the accent squares. */
export function VLMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="16" height="16" fill="var(--accent)" />
      <rect x="16" y="0" width="16" height="16" fill="var(--panel-2)" />
      <rect x="0" y="16" width="16" height="16" fill="var(--panel-2)" />
      <rect x="16" y="16" width="16" height="16" fill="var(--accent)" />
      <rect x="0.25" y="0.25" width="31.5" height="31.5" fill="none" stroke="var(--line-strong)" strokeWidth="0.5" />
      <g fontFamily="var(--font-serif), Georgia, serif" fontSize="13" textAnchor="middle" fill="var(--on-accent)">
        <text x="8" y="12.4">V</text>
        <text x="24" y="28.4">L</text>
      </g>
    </svg>
  );
}
