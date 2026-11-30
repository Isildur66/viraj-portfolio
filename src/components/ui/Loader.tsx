/** CSS-only loader: the VL tile assembles in ≤ 600 ms. Hidden on repeat visits (html.seen) and under reduced motion. */
export function Loader() {
  return (
    <div id="loader" aria-hidden="true">
      <svg width="72" height="72" viewBox="0 0 32 32">
        <rect className="sq" x="0" y="0" width="16" height="16" fill="var(--accent)" style={{ transformOrigin: "8px 8px" }} />
        <rect className="sq" x="16" y="0" width="16" height="16" fill="var(--panel-2)" style={{ transformOrigin: "24px 8px" }} />
        <rect className="sq" x="16" y="16" width="16" height="16" fill="var(--accent)" style={{ transformOrigin: "24px 24px" }} />
        <rect className="sq" x="0" y="16" width="16" height="16" fill="var(--panel-2)" style={{ transformOrigin: "8px 24px" }} />
        <g className="vl" fontFamily="var(--font-serif), Georgia, serif" fontSize="13" textAnchor="middle" fill="var(--on-accent)">
          <text x="8" y="12.4">V</text>
          <text x="24" y="28.4">L</text>
        </g>
      </svg>
    </div>
  );
}
