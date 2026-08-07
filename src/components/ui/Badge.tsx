import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink-border-strong bg-ink-800/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-paper-muted backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
