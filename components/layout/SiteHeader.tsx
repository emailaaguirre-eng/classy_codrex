import Link from "next/link";

export function SiteHeader({ siteTitle = "CoDre-X" }: { siteTitle?: string }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-transparent bg-[var(--background)]/80 backdrop-blur-md transition-colors after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[var(--border)] after:opacity-60">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-6 md:h-16 md:px-12 lg:px-16">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--accent-bright)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          {siteTitle}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-8">
          <Link
            href="#meaning"
            className="hidden font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:inline"
          >
            The mark
          </Link>
          <Link
            href="#signals"
            className="hidden font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] md:inline"
          >
            Signals
          </Link>
        </nav>
      </div>
    </header>
  );
}
