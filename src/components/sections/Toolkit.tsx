import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Rich } from "../ui/Rich";

export function Toolkit() {
  return (
    <SectionView id="toolkit" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.toolkit} />
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {site.toolkit.map((g) => (
          <div key={g.title} className="reveal">
            <h3 className="label text-accent">{g.title}</h3>
            <span aria-hidden="true" className="mt-3 block h-px w-full bg-line" />
            <ul className="mt-4 space-y-2.5">
              {g.items.map((it) => (
                <li key={it} className="text-fg/90">
                  <Rich text={it} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionView>
  );
}
