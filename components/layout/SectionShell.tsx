import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionShell({
  id,
  children,
  className,
  bleed = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 border-t border-[var(--border)]",
        bleed && "overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32",
          bleed && "max-w-none px-0 md:px-0 lg:px-0",
        )}
      >
        {children}
      </div>
    </section>
  );
}
