/** "01 · e4 — About" → keeps the chess move's case, uppercases the section name. */
export function MoveLabel({ label }: { label: string }) {
  const [move, name] = label.split(" — ");
  return (
    <span>
      <span className="normal-case">{move}</span>
      {name && <> — {name}</>}
    </span>
  );
}
