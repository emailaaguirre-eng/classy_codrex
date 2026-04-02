import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";
import type { MeaningSectionBlock } from "@/lib/sanity/types";

export function MeaningSection({ section }: { section: MeaningSectionBlock }) {
  return (
    <SectionShell id="meaning">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          {section.eyebrow ? (
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--accent-bright)]">
              {section.eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-3xl leading-tight tracking-tight text-[var(--foreground)] md:text-4xl">
            {section.title}
          </h2>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            {section.body ? (
              <div className="space-y-6 text-[15px] leading-[1.85] text-[var(--foreground-soft)]">
                {section.body.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            ) : null}
          </Reveal>
          {section.quote?.quote ? (
            <Reveal delay={0.12}>
              <blockquote className="mt-12 border-l border-[var(--accent)]/50 pl-8">
                <p className="font-display text-xl leading-relaxed text-[var(--foreground)] md:text-2xl">
                  {section.quote.quote}
                </p>
                {section.quote.attribution ? (
                  <footer className="mt-4 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                    {section.quote.attribution}
                  </footer>
                ) : null}
              </blockquote>
            </Reveal>
          ) : null}
        </div>
      </div>
    </SectionShell>
  );
}
