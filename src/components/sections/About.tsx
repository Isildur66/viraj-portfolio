import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Tag } from "../ui/Chips";
import { Rich } from "../ui/Rich";

export function About() {
  const a = site.about;
  return (
    <SectionView id="about" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.about} />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="reveal">
          {a.bio.map((p, i) => (
            <p key={i} className="mb-6 text-lg leading-[1.75] text-muted">
              <Rich text={p} />
            </p>
          ))}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Domains">
            {a.tags.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
        <ul className="reveal flex flex-col gap-3">
          {a.cards.map((c) => (
            <li
              key={c.title}
              className={`rounded-lg border p-5 ${
                c.emphasised ? "border-accent-line bg-accent-soft" : "border-line bg-panel"
              }`}
            >
              <p className={`label ${c.emphasised ? "text-accent" : "text-faint"}`}>
                {c.emphasised && <span aria-hidden="true" className="mr-2">■</span>}
                {c.title}
              </p>
              <p className="mt-2 leading-relaxed text-fg">
                <Rich text={c.body} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SectionView>
  );
}
