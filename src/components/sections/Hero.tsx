import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { site } from "@/content/site";
import { Rich } from "../ui/Rich";
import { RoleRotator } from "../ui/RoleRotator";
import { StatCount } from "../ui/StatCount";
import { TrackedLink } from "../ui/TrackedLink";
import { VLMark } from "../ui/VLMark";
import { SectionView } from "../ui/SectionView";

export function Hero() {
  const h = site.hero;
  return (
    <SectionView id="hero" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 pt-14 pb-16 sm:px-6 md:pt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="relative">
          <div aria-hidden="true" className="board-bg pointer-events-none absolute -top-24 -left-24 aspect-square w-[min(720px,140%)]" />

          <div className="relative">
            <p className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {h.status}
            </p>

            <h1 className="mt-8 font-display text-[4.2rem] leading-[0.9] tracking-[-0.02em] sm:text-[6.5rem] lg:text-[7.4rem]">
              <span className="block text-fg">{site.firstName}</span>
              <span className="block italic text-accent">{site.lastName}</span>
            </h1>

            <p className="mt-6 font-mono text-sm text-muted sm:text-base">
              <span className="mr-2 text-accent" aria-hidden="true">■</span>
              <span className="text-fg">
                <RoleRotator roles={h.roles} />
              </span>
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              <Rich text={h.oneLiner} />
            </p>

            <div className="mt-10">
              <p className="label mb-3 text-faint">{h.statsTitle}</p>
              <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
                {h.stats.map((s) => (
                  <div key={s.kicker} className="flex flex-col bg-bg p-5">
                    <dt className="label order-1 text-[0.66rem] text-accent">{s.kicker}</dt>
                    <dd className="order-2 mt-2 whitespace-nowrap font-display text-[2.2rem] leading-none text-fg">
                      <StatCount stat={s} />
                    </dd>
                    <dd className="order-3 mt-2 text-[0.95rem] leading-snug text-muted">{s.label}</dd>
                    <dd className="order-4 mt-3 font-mono text-[0.7rem] text-faint">{s.source}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 font-medium text-on-accent transition hover:bg-accent-strong"
              >
                {h.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <TrackedLink
                href={site.resume}
                event="resume_download"
                params={{ location: "hero" }}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-line-strong px-6 font-medium text-fg transition hover:border-accent-line hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {h.ctaResume}
              </TrackedLink>
              <a
                href="#about"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-line px-5 text-muted transition hover:text-fg"
              >
                {h.ctaScroll.replace(" ↓", "")}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-10 font-mono text-xs tracking-wide text-faint">{h.workedWith}</p>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-28">
            {site.headshot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.headshot}
                alt={h.photoAlt}
                width={800}
                height={1000}
                className="aspect-[4/5] w-full rounded-lg border border-line object-cover"
              />
            ) : (
              <div className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-lg border border-line bg-panel">
                <div aria-hidden="true" className="board-bg absolute inset-0 opacity-80" />
                <VLMark size={200} className="relative" />
                <p className="absolute bottom-4 left-4 right-4 text-center">
                  <Rich text={h.photoTodo} />
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionView>
  );
}
