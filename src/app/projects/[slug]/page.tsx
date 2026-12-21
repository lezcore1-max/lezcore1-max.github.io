import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentEvalDiagram } from "@/components/diagrams/agent-eval-diagram";
import { DistillationChart } from "@/components/diagrams/distillation-chart";
import { PhysicsRagDiagram } from "@/components/diagrams/physics-rag-diagram";
import { RecSysChart } from "@/components/diagrams/recsys-chart";
import { VerdictGraph } from "@/components/diagrams/verdict-graph";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getProjectBySlug, PROJECTS, type Project } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

function FullDiagram({ project }: { project: Project }) {
  switch (project.diagramType) {
    case "agent-eval":
      return <AgentEvalDiagram />;
    case "distillation":
      return <DistillationChart />;
    case "verdict":
      return <VerdictGraph />;
    case "recsys":
      return <RecSysChart />;
    case "physics-rag":
      return <PhysicsRagDiagram />;
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="section-grid flex-1 bg-[var(--bg)]">
        <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to index
            </Link>
          </div>

          <header className="border-b border-[var(--border)] pb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-[var(--text)]">
                PLATE {project.index}
              </span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="text-[var(--text-muted)]">{project.context}</span>
              {project.filters.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] text-[var(--text-body)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1
              className="font-serif font-normal leading-[0.94] tracking-[-0.025em] text-[var(--text)]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-[1.65] text-[var(--text-body)] sm:text-lg">
              {project.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--text)] bg-[var(--text)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85"
                >
                  View GitHub repository
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex h-10 items-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {project.codeBadge ?? "Code coming soon"}
                </span>
              )}

              <div className="panel-nested inline-flex h-10 items-center gap-2.5 px-3.5 font-mono text-xs">
                <span className="font-serif text-xl leading-none tabular-nums text-[var(--text)]">
                  {project.headlineStat.value}
                </span>
                <span className="text-[var(--text-muted)]">
                  {project.headlineStat.label}
                </span>
              </div>
            </div>
          </header>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            <section className="md:col-span-5">
              <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                01 / Problem
              </h2>
              <p className="text-sm leading-[1.65] text-[var(--text-body)] sm:text-[15px]">
                {project.problem}
              </p>

              {project.keyLesson ? (
                <div className="panel mt-6 p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Key Lesson
                  </div>
                  <p className="mt-2 font-serif text-2xl leading-snug text-[var(--text)]">
                    &ldquo;{project.keyLesson}&rdquo;
                  </p>
                </div>
              ) : null}
            </section>

            <section className="md:col-span-7">
              <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                02 / Approach
              </h2>
              <ul className="space-y-3">
                {project.approach.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-[1.65] text-[var(--text-body)] sm:text-[15px]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--text)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-12 border-t border-[var(--border)] pt-10">
            <h2 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              03 / Architecture &amp; Evidence
            </h2>
            <p className="mb-5 max-w-3xl text-sm leading-[1.65] text-[var(--text-body)]">
              {project.architectureSummary}
            </p>
            <div className="panel-featured p-5 sm:p-6">
              <FullDiagram project={project} />
            </div>
          </section>

          <section className="mt-12 border-t border-[var(--border)] pt-10">
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              04 / Measured Results
            </h2>
            <div className="panel overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      <th className="px-4 py-3 font-medium">Metric / Stage</th>
                      <th className="px-4 py-3 font-medium">Value</th>
                      <th className="px-4 py-3 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {project.results.map((row) => (
                      <tr key={row.label}>
                        <td className="px-4 py-3 font-medium text-[var(--text)]">
                          {row.label}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-serif text-xl tabular-nums text-[var(--text)]">
                          {row.value}
                        </td>
                        <td className="px-4 py-3 text-xs text-[var(--text-body)] sm:text-sm">
                          {row.note ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {project.highlights.length > 0 ? (
              <div className="mt-6 space-y-2.5">
                {project.highlights.map((note) => (
                  <p
                    key={note}
                    className="border-l-2 border-[var(--border)] pl-3.5 text-sm leading-[1.65] text-[var(--text-body)]"
                  >
                    {note}
                  </p>
                ))}
              </div>
            ) : null}
          </section>

          {project.caveats.length > 0 ? (
            <section className="panel mt-10 border-dashed border-[var(--border-strong)] p-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text)]">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Methodological Notes &amp; Disclosures
              </div>
              <ul className="space-y-2 text-sm leading-[1.65] text-[var(--text-body)]">
                {project.caveats.map((c) => (
                  <li key={c} className="pl-1">
                    — {c}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-10 border-t border-[var(--border)] pt-8">
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              05 / Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <nav
            aria-label="Project navigation"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}/`}
                className="panel block p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </div>
                <div className="mt-1 font-serif text-2xl text-[var(--text)]">
                  {prevProject.shortTitle}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}/`}
                className="panel block p-5 text-left transition-colors hover:border-[var(--border-strong)] sm:text-right"
              >
                <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:justify-end">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="mt-1 font-serif text-2xl text-[var(--text)]">
                  {nextProject.shortTitle}
                </div>
              </Link>
            ) : null}
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
