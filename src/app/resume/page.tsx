import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PrintButton } from "@/components/print-button";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Print-friendly résumé of ${PROFILE.name} — IIT Roorkee B.Tech student and ML engineer.`,
};

export default function ResumePage() {
  return (
    <div className="print-reset flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="section-grid print-reset flex-1 bg-[var(--bg)] py-8 sm:py-12">
        <div className="print-reset mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to index
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={withBasePath(PROFILE.resumePdfPath)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                /resume.pdf
              </a>
              <PrintButton />
            </div>
          </div>

          <article className="print-sheet panel-featured p-6 sm:p-10">
            <header className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 print:flex-row print:items-start print:gap-2 print:pb-2.5 sm:flex-row sm:items-start">
              <div>
                <h1 className="font-serif text-5xl leading-none tracking-tight text-[var(--text)]">
                  {PROFILE.name}
                </h1>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  IIT Roorkee · B.Tech
                </p>
              </div>
              <div className="space-y-0.5 font-mono text-xs text-[var(--text-body)] sm:text-right">
                <div>{PROFILE.email}</div>
                <div>
                  <a href={PROFILE.phoneHref} className="hover:underline">
                    {PROFILE.phone}
                  </a>
                </div>
                <div>{PROFILE.location}</div>
                <div>
                  <a href={PROFILE.githubUrl} className="hover:underline">
                    github.com/{PROFILE.githubUsername}
                  </a>
                </div>
                <div>
                  <a href={PROFILE.linkedinUrl} className="hover:underline">
                    linkedin.com/in/vansh-sharma-b97aa2319
                  </a>
                </div>
              </div>
            </header>

            <p className="panel-nested mt-4 px-4 py-3 text-sm leading-[1.65] text-[var(--text)] print:mt-2 print:px-0 print:py-1 print:border-0">
              Student ML engineer building evaluated, production-minded AI
              systems: LLM agent evaluation, fine-tuning &amp; serving, RAG, and
              recommender systems.
            </p>

            <section className="mt-6">
              <h2 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
                Education
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {PROFILE.education.map((entry, idx) => (
                  <li
                    key={entry.institution}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span>
                      <strong className="font-semibold text-[var(--text)]">
                        {idx === 0 ? "IIT Roorkee, B.Tech" : entry.program}
                      </strong>{" "}
                      <span className="text-[var(--text-body)]">
                        {idx === 0
                          ? "· Indian Institute of Technology, Roorkee"
                          : `· ${entry.institution}, Jaipur`}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {entry.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-6">
              <h2 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
                Projects
              </h2>
              <div className="mt-3 space-y-4 print:mt-1.5 print:space-y-2">
                {PROJECTS.map((project) => (
                  <div key={project.slug} className="print:break-inside-avoid">
                    <div className="flex flex-col justify-between gap-0.5 print:flex-row print:items-baseline sm:flex-row sm:items-baseline">
                      <div className="text-sm font-semibold text-[var(--text)] print:text-[8.3pt]">
                        {project.title}{" "}
                        <span className="font-normal text-[var(--text-muted)]">
                          · {project.context}
                        </span>
                      </div>
                      <div className="font-mono text-[10.5px] text-[var(--text-muted)] print:text-[6.8pt]">
                        {project.stack.slice(0, 6).join(" · ")}
                      </div>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-body)] print:mt-0.5 print:space-y-0.5 sm:text-[13px]">
                      <li>{project.summary}</li>
                      <li>
                        <strong>{project.headlineStat.value}</strong>{" "}
                        {project.headlineStat.label} — {project.approach[project.approach.length - 1]}
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <h2 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
                Skills
              </h2>
              <dl className="mt-3 space-y-1.5 text-xs sm:text-[13px]">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-3"
                  >
                    <dt className="font-semibold text-[var(--text)] sm:col-span-3">
                      {group.category}
                    </dt>
                    <dd className="text-[var(--text-body)] sm:col-span-9">
                      {group.items.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-6">
              <h2 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
                Problem Solving
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)] sm:text-[13px]">
                LeetCode ({PROFILE.leetcodeUsername}): ~274 problems solved (237
                C++, 31 MySQL, 6 Python) · Strongest topics: Array (127), Dynamic
                Programming (45), Hash Table (43), DFS (42), BFS (35),
                Backtracking (17), Union-Find (13) · 50 Days Badge 2026 &amp; 100
                Days Badge 2026.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
