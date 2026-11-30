import { site } from "@/content/site";

export function Statement() {
  const s = site.statement;
  return (
    <section aria-label="Product belief" className="relative overflow-hidden border-y border-line bg-panel/50">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[22rem] leading-none text-fg opacity-[0.035] md:text-[30rem]"
      >
        ♞
      </span>
      <div className="reveal relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 md:py-32">
        <p className="font-display text-[2.2rem] leading-[1.1] text-fg sm:text-5xl md:text-6xl">
          {s.lead} <span className="block italic text-accent">{s.accent}</span>
        </p>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">{s.support}</p>
      </div>
    </section>
  );
}
