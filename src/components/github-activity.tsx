import { ArrowUpRight } from "lucide-react";
import type { ContributionDay, GitHubActivityData } from "@/data/activity";
import { GitHubIcon } from "./brand-icons";
import { SectionHeading } from "./section-heading";

const LANG_CLASSES = [
  "bg-[var(--bar-fill)]",
  "hatch-bar border-l border-[var(--bg)]",
  "dot-bar border-l border-[var(--bg)]",
  "bg-[var(--bar-fill-alt)] border-l border-[var(--bg)]",
  "bg-[var(--bar-track)] border-l border-[var(--bg)]",
];

const SWATCH_CLASSES = [
  "bg-[var(--bar-fill)]",
  "hatch-bar border border-[var(--border-strong)]",
  "dot-bar border border-[var(--border)]",
  "bg-[var(--bar-fill-alt)]",
  "bg-[var(--bar-track)]",
];

function levelFill(level: 0 | 1 | 2 | 3 | 4) {
  switch (level) {
    case 1:
      return "var(--heat-1)";
    case 2:
      return "var(--heat-2)";
    case 3:
      return "var(--heat-3)";
    case 4:
      return "var(--heat-4)";
    default:
      return "var(--heat-0)";
  }
}

function buildWeeks(days: ContributionDay[]) {
  if (days.length === 0) return [];
  const firstDay = new Date(`${days[0].date}T00:00:00Z`);
  const leadingBlanks = firstDay.getUTCDay();
  const padded: Array<ContributionDay | null> = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...days,
  ];
  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export function GithubActivitySection({ data }: { data: GitHubActivityData }) {
  const weeks = buildWeeks(data.contributions);
  const cell = 11;
  const gap = 3;
  const step = cell + gap;
  const svgWidth = Math.max(weeks.length * step + 2, 100);
  const svgHeight = 7 * step + 2;

  return (
    <section
      id="activity"
      className="section-grid border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Open Source"
          whisper="silver gelatin log"
          title="GitHub Activity"
          description="Fetched at build time from the public GitHub REST API with zero client-side tokens and graceful static fallback."
          aside={
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              @{data.username}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          }
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="panel p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Public repos
                </div>
                <div className="mt-2 font-serif text-5xl leading-none tabular-nums text-[var(--text)]">
                  {data.publicRepos}
                </div>
                <div className="mt-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                  {data.ownRepos} original
                </div>
              </div>

              <div className="panel p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Contributions
                </div>
                <div className="mt-2 font-serif text-5xl leading-none tabular-nums text-[var(--text)]">
                  {data.totalContributions !== null ? data.totalContributions : "—"}
                </div>
                <div className="mt-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                  last 12 months
                </div>
              </div>
            </div>

            <div className="panel flex-1 p-5">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Top languages (original repos)
              </div>
              <div
                className="mb-3 flex h-3 w-full overflow-hidden rounded-sm border border-[var(--border)]"
                style={{ backgroundColor: "var(--bar-track)" }}
              >
                {data.topLanguages.map((lang, idx) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.pct}%`}
                    className={LANG_CLASSES[idx % LANG_CLASSES.length]}
                    style={{ width: `${lang.pct}%` }}
                  />
                ))}
              </div>
              <ul className="space-y-2">
                {data.topLanguages.map((lang, idx) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between font-mono text-xs"
                  >
                    <span className="flex items-center gap-2 text-[var(--text)]">
                      <span
                        className={`h-2.5 w-2.5 rounded-[2px] ${SWATCH_CLASSES[idx % SWATCH_CLASSES.length]}`}
                        aria-hidden="true"
                      />
                      {lang.name}
                    </span>
                    <span className="tabular-nums text-[var(--text-muted)]">
                      {lang.count} ({lang.pct}%)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel-featured flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs text-[var(--text)]">
                Contribution heatmap ·{" "}
                <span className="text-[var(--text-muted)]">@{data.username}</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className="h-2.5 w-2.5 rounded-[2px] border border-[var(--border)]"
                    style={{ backgroundColor: levelFill(lvl) }}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            {weeks.length > 0 ? (
              <div className="overflow-x-auto pb-1">
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="h-auto w-full min-w-[620px]"
                  role="img"
                  aria-label={`GitHub contribution heatmap for ${data.username}: ${data.totalContributions ?? 0} contributions over the past year`}
                >
                  {weeks.map((week, wi) =>
                    week.map((day, di) => {
                      if (!day) return null;
                      const tip = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
                      return (
                        <rect
                          key={day.date}
                          x={wi * step + 1}
                          y={di * step + 1}
                          width={cell}
                          height={cell}
                          rx="2"
                          fill={levelFill(day.level)}
                        >
                          <title>{tip}</title>
                        </rect>
                      );
                    })
                  )}
                </svg>
              </div>
            ) : (
              <div className="panel-nested flex min-h-[120px] items-center justify-center border-dashed p-6 text-center font-mono text-xs text-[var(--text-muted)]">
                Contribution grid unavailable during this offline build. View live
                history at github.com/{data.username}.
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] text-[var(--text-muted)]">
              <span>
                Snapshot: {data.fetchedAt} ({data.source})
              </span>
              <span>No client-side API tokens</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
