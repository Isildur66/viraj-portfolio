import { site } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionView } from "../ui/SectionView";
import { Rich } from "../ui/Rich";

export function Toolkit() {
  return (
    <SectionView id="toolkit" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <SectionHeading section={site.sections.toolkit} />
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-3">
        {site.toolkit.map((g) => (
          <div key={g.title} className="reveal">
            <h3 className="label text-accent">{g.title}</h3>
            <span aria-hidden="true" className="mt-4 block h-px w-full bg-accent-line" />
            <ul className="mt-6 space-y-3.5">
              {g.items.map((it) => (
                <li key={it} className="flex gap-3 text-[1.05rem] leading-snug text-fg/85">
                  <span aria-hidden="true" className="text-faint">–</span>
                  <span>
                    <Rich text={it} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionView>
  );
}
