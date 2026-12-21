import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function MoreGithubStrip() {
  return (
    <section
      aria-label="More repositories on GitHub"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Also on GitHub
            </span>
            <span className="font-script text-xl leading-none text-[var(--text-muted)]">
              archive notes
            </span>
          </div>
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-body)] transition-colors hover:text-[var(--text)]"
          >
            All public repos
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROFILE.moreOnGithub.map((repo) => (
            <div key={repo.name} className="panel flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-2xl leading-tight tracking-tight text-[var(--text)] transition-opacity hover:opacity-75"
                  >
                    {repo.title}
                  </a>
                  <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    {repo.language}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-[1.65] text-[var(--text-body)]">
                  {repo.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] uppercase tracking-[0.1em]">
                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text)] hover:underline"
                >
                  Repo
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                {repo.liveUrl ? (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-body)] underline underline-offset-2 hover:text-[var(--text)]"
                  >
                    Live console
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
                {repo.statusNote ? (
                  <span className="text-[var(--text-muted)]">{repo.statusNote}</span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
