import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";
import type { CapabilitiesSectionBlock } from "@/lib/sanity/types";

export function CapabilitiesSection({ section }: { section: CapabilitiesSectionBlock }) {
  return (
    <SectionShell>
      <div className="px-6 md:px-12 lg:px-16">
        <Reveal>
          {section.eyebrow ? (
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
              {section.eyebrow}
            </p>
          ) : null}
          <h2 className="max-w-2xl font-display text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
            {section.title}
          </h2>
          {section.introduction ? (
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-[var(--foreground-soft)]">
              {section.introduction}
            </p>
          ) : null}
        </Reveal>

        <div className="relative mt-20">
          <div
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--border-strong)] to-transparent md:block"
            aria-hidden
          />
          <ul className="grid gap-12 md:grid-cols-2 md:gap-x-16 md:gap-y-16 lg:gap-x-24">
            {section.groups.map((g, i) => (
              <Reveal key={g.title} delay={Math.min(i * 0.05, 0.25)}>
                <li className="group relative">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-[var(--muted)] tabular-nums opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent-bright)] md:text-2xl">
                      {g.title}
                    </h3>
                  </div>
                  {g.summary ? (
                    <p className="mt-4 text-sm leading-relaxed text-[var(--foreground-soft)]">{g.summary}</p>
                  ) : null}
                  {g.signals?.length ? (
                    <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-6">
                      {g.signals.map((s) => (
                        <li
                          key={s}
                          className="flex gap-3 text-[13px] leading-snug text-[var(--muted)] before:mt-2 before:h-px before:w-6 before:shrink-0 before:bg-[var(--accent)]/40 before:content-['']"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
