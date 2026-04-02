import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";
import type { BuildPhilosophySectionBlock } from "@/lib/sanity/types";

export function BuildPhilosophySection({ section }: { section: BuildPhilosophySectionBlock }) {
  const c = section.content;

  return (
    <SectionShell className="bg-[var(--surface-subtle)]">
      <div className="px-6 md:px-12 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            {c.eyebrow ? (
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
                {c.eyebrow}
              </p>
            ) : null}
            <h2 className="font-display text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
              {c.title}
            </h2>
            {c.introduction ? (
              <p className="mt-6 text-[15px] leading-[1.85] text-[var(--foreground-soft)]">{c.introduction}</p>
            ) : null}
          </Reveal>
          <div className="lg:col-span-8">
            <ol className="space-y-10">
              {c.pillars?.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <li className="grid gap-4 border-b border-[var(--border)] pb-10 md:grid-cols-[7rem_1fr] md:gap-8">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-[var(--foreground)]">{p.title}</h3>
                      {p.body ? (
                        <p className="mt-3 text-[14px] leading-[1.8] text-[var(--foreground-soft)]">{p.body}</p>
                      ) : null}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            {c.quote?.quote ? (
              <Reveal delay={0.15}>
                <blockquote className="mt-14 max-w-xl">
                  <p className="font-display text-lg italic leading-relaxed text-[var(--foreground)] md:text-xl">
                    {c.quote.quote}
                  </p>
                  {c.quote.attribution ? (
                    <footer className="mt-4 text-xs uppercase tracking-widest text-[var(--muted)]">
                      {c.quote.attribution}
                    </footer>
                  ) : null}
                </blockquote>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
