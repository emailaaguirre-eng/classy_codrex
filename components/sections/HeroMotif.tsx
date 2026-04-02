"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function HeroMotif({ caption }: { caption?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 28, damping: 18 });
  const sy = useSpring(my, { stiffness: 28, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      mx.set(x);
      my.set(y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  const transform = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;

  return (
    <div className="relative flex flex-col items-end gap-4 select-none" aria-hidden>
      <motion.div
        className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64"
        style={reduce ? undefined : { transform }}
      >
        <div className="absolute inset-0 rounded-[2px] border border-[var(--border)] bg-[var(--surface-elevated)]/40 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]" />
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-4 text-[var(--accent-bright)] opacity-[0.85]"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.35"
        >
          <path d="M28 172V28h48c36 0 58 22 58 56 0 34-22 56-58 56H28Z" opacity="0.9" />
          <path d="M118 172V28h54" opacity="0.55" />
          <path d="M118 100h38" opacity="0.45" />
          <circle cx="100" cy="100" r="78" strokeDasharray="1 5" opacity="0.2" />
        </svg>
        <div className="pointer-events-none absolute -inset-px bg-gradient-to-br from-[var(--accent)]/15 via-transparent to-transparent" />
      </motion.div>
      {caption ? (
        <p className="max-w-[12rem] text-right font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
