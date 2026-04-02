import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";
import { HeroMotif } from "./HeroMotif";
import { SanityImg } from "../media/SanityImg";

export function HeroSection({ hero, className }: { hero: HeroContent; className?: string }) {
  const cta = hero.ctaHref && hero.ctaLabel;

  return (
    <header
      className={cn(
        "relative min-h-[min(100svh,920px)] border-b border-[var(--border)]",
        className,
      )}
    >
      {hero.backgroundImage ? (
        <div className="pointer-events-none absolute inset-0 opacity-[0.14]">
          <SanityImg image={hero.backgroundImage} fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background)]/85 to-[var(--background)]" />
        </div>
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(61,95,138,0.12),transparent)]" />
      )}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden />

      <div className="relative mx-auto flex min-h-[min(100svh,920px)] max-w-[1200px] flex-col justify-end gap-16 px-6 pb-16 pt-28 md:flex-row md:items-end md:justify-between md:gap-10 md:px-12 md:pb-20 md:pt-32 lg:px-16">
        <div className="max-w-xl md:max-w-[34rem]">
          {hero.eyebrow ? (
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-[clamp(2.35rem,5vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[var(--foreground)]">
            {hero.headline}
          </h1>
          {hero.subheadline ? (
            <p className="mt-5 font-display text-xl italic text-[var(--muted)] md:text-2xl">
              {hero.subheadline}
            </p>
          ) : null}
          {hero.supportingText ? (
            <p className="mt-8 max-w-prose text-[15px] leading-[1.75] text-[var(--foreground-soft)]">
              {hero.supportingText}
            </p>
          ) : null}
          {cta ? (
            <div className="mt-10">
              <Button asChild size="lg">
                <Link href={hero.ctaHref!}>{hero.ctaLabel}</Link>
              </Button>
            </div>
          ) : null}
        </div>
        <HeroMotif caption={hero.motifCaption} />
      </div>
    </header>
  );
}
