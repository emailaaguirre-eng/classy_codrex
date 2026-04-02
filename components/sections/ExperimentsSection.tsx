import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";
import type { ExperimentsSectionBlock } from "@/lib/sanity/types";

export function ExperimentsSection({ section }: { section: ExperimentsSectionBlock }) {
  return (
    <SectionShell>
      <div className="grid gap-12 px-6 md:grid-cols-12 md:px-12 lg:px-16">
        <Reveal className="md:col-span-5">
          {section.eyebrow ? (
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
              {section.eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
            {section.title}
          </h2>
          {section.lead ? (
            <p className="mt-6 text-[15px] leading-[1.85] text-[var(--foreground-soft)]">{section.lead}</p>
          ) : null}
        </Reveal>
        <ul className="space-y-6 md:col-span-7">
          {section.items?.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <li className="flex flex-col gap-2 border-l-2 border-[var(--accent)]/30 pl-6 transition-colors hover:border-[var(--accent)]">
                <span className="font-display text-lg text-[var(--foreground)]">{item.title}</span>
                {item.note ? (
                  <span className="text-[13px] leading-relaxed text-[var(--muted)]">{item.note}</span>
                ) : null}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
