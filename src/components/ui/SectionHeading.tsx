import type { Section } from "@/content/types";
import { MoveLabel } from "./MoveLabel";
import { Rich } from "./Rich";

/** Label (chess move) → large serif headline (" / " = line break) → optional intro. */
export function SectionHeading({ section, accentLast = false }: { section: Section; accentLast?: boolean }) {
  const lines = section.headline.split(" / ");
  return (
    <header className="reveal mb-12 max-w-3xl md:mb-16">
      <p className="label flex items-center gap-3 text-accent">
        <MoveLabel label={section.label} />
        <span aria-hidden="true" className="h-px w-10 bg-accent-line" />
      </p>
      <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] tracking-[-0.01em] text-fg sm:text-6xl">
        {lines.map((l, i) => (
          <span key={i} className={`block ${accentLast && i === lines.length - 1 ? "italic text-accent" : ""}`}>
            {l}
          </span>
        ))}
      </h2>
      {section.intro && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          <Rich text={section.intro} />
        </p>
      )}
    </header>
  );
}
