"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--text)] bg-[var(--text)] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      Print / Save PDF
    </button>
  );
}
