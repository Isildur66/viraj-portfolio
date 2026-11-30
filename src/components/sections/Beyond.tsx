import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Rich, isEmpty, visible } from "../ui/Rich";
import { TrackedLink } from "../ui/TrackedLink";

function MiniBoard() {
  // decorative 8×8 board
  return (
    <svg viewBox="0 0 8 8" className="h-20 w-20 rounded-sm border border-line" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => {
        const x = i % 8;
        const y = Math.floor(i / 8);
        return (
          <rect key={i} x={x} y={y} width="1" height="1" fill={(x + y) % 2 ? "var(--panel-2)" : "var(--accent-soft)"} />
        );
      })}
      <text x="6.5" y="6.85" fontSize="1.2" textAnchor="middle" fill="var(--accent)">♞</text>
    </svg>
  );
}

export function Beyond() {
  const b = site.beyond;
  const favs = visible(b.reading.favourites);
  const showThird = !isEmpty(b.third.body) || !isEmpty(b.third.title);
  const card = "reveal flex flex-col rounded-lg border border-line bg-panel p-6 sm:p-8";
  return (
    <SectionView id="beyond" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.beyond} />
      <div className={`grid gap-4 md:grid-cols-2 ${showThird ? "lg:grid-cols-3" : ""}`}>
        <article className={card}>
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-3xl text-fg">
              <span aria-hidden="true" className="mr-2 text-accent">{b.chess.icon}</span>
              {b.chess.title}
            </h3>
            <MiniBoard />
          </div>
          <p className="mt-4 leading-relaxed text-muted">{b.chess.body}</p>
          {!isEmpty(b.chess.detail) && (
            <p className="mt-3 text-sm text-muted">
              <Rich text={b.chess.detail} />
            </p>
          )}
          {!isEmpty(b.chess.opening) && (
            <p className="mt-2 text-sm text-muted">
              <Rich text={b.chess.opening} />
            </p>
          )}
          {b.chess.profileUrl && (
            <TrackedLink
              href={b.chess.profileUrl}
              event="outbound_click"
              params={{ link_type: "chess", url: b.chess.profileUrl }}
              className="mt-6 inline-flex items-center gap-1 text-accent hover:underline"
            >
              {b.chess.profileLabel.replace(" →", "")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          )}
        </article>

        <article className={card}>
          <h3 className="font-display text-3xl text-fg">
            <span aria-hidden="true" className="mr-2">{b.reading.icon}</span>
            {b.reading.title}
          </h3>
          {!isEmpty(b.reading.current) && (
            <div className="mt-5">
              <p className="label text-faint">{b.reading.currentLabel}</p>
              <p className="mt-2 border-l-2 border-accent pl-3 font-display text-xl text-fg">
                <Rich text={b.reading.current} />
              </p>
            </div>
          )}
          {favs.length > 0 && (
            <div className="mt-6">
              <p className="label text-faint">{b.reading.favouritesLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {favs.map((f) => (
                  <li key={f} className="rounded-sm border border-line border-l-4 border-l-accent-line bg-bg/40 px-3 py-2 text-sm text-fg">
                    <Rich text={f} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        {showThird && (
          <article className={card}>
            {!isEmpty(b.third.title) && (
              <h3 className="font-display text-3xl text-fg">
                {b.third.icon && <span aria-hidden="true" className="mr-2">{b.third.icon}</span>}
                {b.third.title}
              </h3>
            )}
            <p className="mt-4 leading-relaxed text-muted">
              <Rich text={b.third.body} />
            </p>
          </article>
        )}
      </div>
    </SectionView>
  );
}
