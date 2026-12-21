"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";
import { CommandPalette } from "./command-palette";

const NAV_LINKS = [
  { href: "/#projects", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#skills", label: "Skills" },
  { href: "/#activity", label: "Activity" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Navbar() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-[var(--text)] transition-opacity hover:opacity-80"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-serif text-base leading-none tracking-tight text-[var(--text)]">
              {PROFILE.shortMark}
            </span>
            <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-body)]">
              {PROFILE.name}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/resume/"
              className="border-b border-[var(--border-strong)] pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text)] transition-opacity hover:opacity-75"
            >
              Résumé
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <kbd className="hidden rounded border border-[var(--border)] px-1 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-body)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--border)]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-body)] transition-colors hover:text-[var(--text)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/resume/"
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text)]"
              >
                Résumé (print view)
              </Link>
            </div>
          </nav>
        ) : null}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
