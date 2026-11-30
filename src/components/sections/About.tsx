import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Rich } from "../ui/Rich";

export function About() {
  const a = site.about;
  return (
    <SectionView id="about" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.about} />
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="reveal">
          {a.bio.map((p, i) => (
            <p key={i} className="mb-7 text-lg leading-[1.8] text-fg/75 sm:text-xl">
              <Rich text={p} />
            </p>
          ))}
          <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Domains and tools">
            {a.tags.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-line-strong px-3.5 py-2 font-mono text-[0.72rem] tracking-wide text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ul className="reveal flex flex-col gap-4">
          {a.cards.map((c) => (
            <li
              key={c.title}
              className={`rounded-md border p-6 sm:p-7 ${
                c.emphasised ? "border-accent bg-accent text-on-accent" : "border-line bg-panel"
              }`}
            >
              <p className={`label text-[0.66rem] ${c.emphasised ? "text-on-accent/90" : "text-faint"}`}>{c.title}</p>
              <p className={`mt-3 font-grotesk text-xl font-bold ${c.emphasised ? "text-on-accent" : "text-fg"}`}>
                {c.heading}
              </p>
              <p className={`mt-2 ${c.emphasised ? "text-on-accent" : "text-muted"}`}>
                <Rich text={c.body} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SectionView>
  );
}
