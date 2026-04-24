"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { SanityImg } from "@/components/media/SanityImg";
import type { FooterSignatureData } from "@/lib/sanity/types";

export function FooterSignature({ data }: { data: FooterSignatureData }) {
  const reduce = useReducedMotion();
  const prefix = data.poweredPrefix ?? "Powered by";
  const brand = data.brandName ?? "CoDre-X";
  const glyphLabel = data.glyphLabel ?? `${brand} monogram`;

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--smoke)]">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
      <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-24 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            {data.inscription ? (
              <p className="font-display text-xl leading-snug text-[var(--ivory)] md:text-2xl">
                {data.inscription}
              </p>
            ) : null}
            {data.sealPhrase ? (
              <p className="mt-4 text-[13px] leading-relaxed text-[var(--mist)]">{data.sealPhrase}</p>
            ) : null}
          </div>

          <div className="flex flex-col items-start gap-8 md:items-end">
            {data.monogramImage ? (
              <SanityImg image={data.monogramImage} width={80} height={80} className="opacity-90" />
            ) : (
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="relative"
              >
                <div
                  className="flex h-20 w-20 items-center justify-center border border-[var(--border-strong)] bg-[var(--graphite)] shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]"
                  aria-label={glyphLabel}
                  role="img"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="h-11 w-11 text-[var(--accent-soft)]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    aria-hidden
                  >
                    <path d="M12 52V12h18c14 0 22 8 22 20 0 12-8 20-22 20H12Z" />
                    <path d="M44 52V12" opacity="0.45" />
                    <path d="M44 32h10" opacity="0.35" />
                  </svg>
                </div>
                <span className="sr-only">{glyphLabel}</span>
              </motion.div>
            )}

            <motion.div
              className="group text-left md:text-right"
              whileHover={reduce ? undefined : { x: 0 }}
            >
              <Link
                href="/"
                className="inline-flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--smoke)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-[var(--mist)] transition-colors group-hover:text-[var(--ivory)]">
                  {prefix}
                </span>
                <span className="font-display text-2xl tracking-tight text-[var(--ivory)] transition-colors group-hover:text-[var(--accent-soft)] md:text-3xl">
                  {brand}
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
        <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]/80">
          © {new Date().getFullYear()} B&D Servicing LLC. CoDre-X is a mark of B&D Servicing.
        </p>
      </div>
    </footer>
  );
}
