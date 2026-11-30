import { site } from "@/content/site";

export function Ticker() {
  const items = site.ticker;
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="label flex items-center whitespace-nowrap text-muted">
          <span className="px-6">{t}</span>
          <span className="text-[0.5rem] text-accent" aria-hidden="true">■</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker overflow-hidden border-y border-line bg-panel/40 py-4" role="region" aria-label="Roles and focus areas">
      <div className="ticker-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
