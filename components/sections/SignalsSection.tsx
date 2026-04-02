import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";
import { SanityImg } from "@/components/media/SanityImg";
import type { SignalsSectionBlock } from "@/lib/sanity/types";

export function SignalsSection({ section }: { section: SignalsSectionBlock }) {
  return (
    <SectionShell id="signals">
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

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {section.signals.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.04, 0.2)}>
              <li className="group flex h-full flex-col border border-[var(--border)] bg-[var(--surface-subtle)] p-6 transition-colors duration-500 hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                  {s.image ? (
                    <SanityImg
                      image={s.image}
                      fill
                      className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--graphite)] to-[var(--smoke)]" />
                  )}
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.04]" />
                </div>
                {s.category ? (
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent-bright)]">
                    {s.category}
                  </span>
                ) : null}
                <h3 className="mt-2 font-display text-lg text-[var(--foreground)]">{s.title}</h3>
                {s.descriptor ? (
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[var(--foreground-soft)]">
                    {s.descriptor}
                  </p>
                ) : null}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
