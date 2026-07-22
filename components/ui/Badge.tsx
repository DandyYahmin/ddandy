import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-fg-muted shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-200 hover:border-accent-line hover:bg-accent-soft hover:text-accent">
      {children}
    </span>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium tracking-tight text-fg-muted">
      {children}
    </span>
  );
}
