import { ArrowUpRight, Award, Code2 } from "lucide-react";
import type { LeetCodeStatsData } from "@/data/activity";
import { SectionHeading } from "./section-heading";

const LANG_CLASSES = [
  "bg-[var(--bar-fill)]",
  "hatch-bar border-l border-[var(--bg)]",
  "dot-bar border-l border-[var(--bg)]",
];

const SWATCH_CLASSES = [
  "bg-[var(--bar-fill)]",
  "hatch-bar border border-[var(--border-strong)]",
  "dot-bar border border-[var(--border)]",
];

export function LeetCodeSection({ data }: { data: LeetCodeStatsData }) {
  const maxTopic = Math.max(...data.topics.map((t) => t.count), 1);
  const langTotal = data.languages.reduce((sum, l) => sum + l.count, 0) || 1;

  return (
    <section
      id="cp"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Fundamentals"
          whisper="consistency over hacks"
          title="Competitive Programming"
          description="Daily algorithmic practice emphasizing data structures, dynamic programming, graph traversal, and SQL fundamentals."
          aside={
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              LeetCode · {data.username}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          }
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="panel-featured p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Problems solved
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-serif text-6xl leading-none tabular-nums text-[var(--text)]">
                  ~{data.totalSolved}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  verified snapshot
                </span>
              </div>

              <div className="mt-6">
                <div
                  className="mb-3 flex h-3 w-full overflow-hidden rounded-sm border border-[var(--border)]"
                  style={{ backgroundColor: "var(--bar-track)" }}
                >
                  {data.languages.map((lang, idx) => (
                    <div
                      key={lang.name}
                      className={LANG_CLASSES[idx % LANG_CLASSES.length]}
                      style={{ width: `${(lang.count / langTotal) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                  {data.languages.map((lang, idx) => (
                    <div key={lang.name} className="panel-nested px-3 py-2">
                      <div className="flex items-center gap-1.5 text-[10.5px] text-[var(--text-muted)]">
                        <span
                          className={`h-2 w-2 rounded-[2px] ${SWATCH_CLASSES[idx % SWATCH_CLASSES.length]}`}
                          aria-hidden="true"
                        />
                        {lang.name}
                      </div>
                      <div className="mt-1 font-serif text-2xl leading-none tabular-nums text-[var(--text)]">
                        {lang.count}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {data.badges.map((badge) => (
                <div key={badge.name} className="panel flex flex-col justify-between p-5">
                  <div className="flex w-full items-center justify-between">
                    <Award className="h-4 w-4 text-[var(--text)]" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--text-muted)]">
                      {badge.year}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="font-serif text-2xl leading-tight text-[var(--text)]">
                      {badge.name}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                      {badge.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-6 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Strongest topics (solved count)
              </h3>
              <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                C++ · MySQL · Python
              </span>
            </div>

            <div className="space-y-4">
              {data.topics.map((topic, idx) => (
                <div key={topic.name} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium text-[var(--text)]">
                      {topic.name}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-body)]">
                      {topic.count}
                    </span>
                  </div>
                  <div
                    className="h-3 w-full overflow-hidden rounded-sm border border-[var(--border)]"
                    style={{ backgroundColor: "var(--bar-track)" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${(topic.count / maxTopic) * 100}%`,
                        backgroundColor:
                          idx === 0 ? "var(--bar-fill)" : "var(--bar-fill-alt)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] text-[var(--text-muted)]">
              Problems can span multiple tags; counts reflect verified topic breakdown
              from LeetCode profile {data.username}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
