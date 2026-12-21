import Link from "next/link";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          © {year} {PROFILE.name} · Built with Next.js
        </div>
        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text)]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text)]"
          >
            LeetCode
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[var(--text)]"
          >
            Email
          </a>
          <Link
            href="/resume/"
            className="transition-colors hover:text-[var(--text)]"
          >
            Résumé
          </Link>
        </div>
      </div>
    </footer>
  );
}
