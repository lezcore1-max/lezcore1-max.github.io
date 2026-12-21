"use client";

import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { AgentEvalDiagram } from "./diagrams/agent-eval-diagram";
import { DistillationChart } from "./diagrams/distillation-chart";
import { PhysicsRagDiagram } from "./diagrams/physics-rag-diagram";
import { RecSysChart } from "./diagrams/recsys-chart";
import { VerdictGraph } from "./diagrams/verdict-graph";
import { usePortfolioFocus } from "./focus-context";
import { Reveal, SectionHeading } from "./section-heading";

const LLM_ORDER = [
  "agent-eval-gate",
  "ticket-to-json-distillation",
  "verdict",
  "physics-rag-chatbot",
  "recommendation-systems",
];
const LLM_PRIMARY = new Set([
  "agent-eval-gate",
  "ticket-to-json-distillation",
  "verdict",
  "physics-rag-chatbot",
]);

const DATA_ORDER = [
  "recommendation-systems",
  "physics-rag-chatbot",
  "ticket-to-json-distillation",
  "agent-eval-gate",
  "verdict",
];
const DATA_PRIMARY = new Set([
  "recommendation-systems",
  "physics-rag-chatbot",
  "ticket-to-json-distillation",
]);

function CardVisual({ project }: { project: Project }) {
  switch (project.diagramType) {
    case "agent-eval":
      return <AgentEvalDiagram compact />;
    case "distillation":
      return <DistillationChart compact />;
    case "verdict":
      return <VerdictGraph compact />;
    case "recsys":
      return <RecSysChart compact />;
    case "physics-rag":
      return <PhysicsRagDiagram compact />;
  }
}

export function ProjectsSection() {
  const { focus } = usePortfolioFocus();
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visibleProjects = useMemo(() => {
    const order = focus === "llm" ? LLM_ORDER : DATA_ORDER;
    const base =
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.filters.includes(filter));
    return [...base].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  }, [filter, focus]);

  const primarySet = focus === "llm" ? LLM_PRIMARY : DATA_PRIMARY;

  return (
    <section
      id="projects"
      className="section-grid border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / Work"
          whisper="five contact plates"
          title="Selected Work"
          description="Evaluated ML systems spanning CI release gates, distillation & serving, multi-agent verification, hybrid recommendation, and domain-guarded RAG."
          aside={
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text)]">
              Focus: {focus === "llm" ? "LLM systems" : "Data & recommenders"}
            </div>
          }
        />

        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mb-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`rounded-xl border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-[var(--text)] bg-[var(--text)] font-semibold text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="space-y-6">
          {visibleProjects.map((project, idx) => {
            const isHighlighted = primarySet.has(project.slug);
            return (
              <Reveal key={`${focus}-${project.slug}`} delay={Math.min(idx * 0.04, 0.16)}>
                <article
                  className={`${
                    isHighlighted ? "panel-featured" : "panel"
                  } p-6 sm:p-8`}
                >
                  <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
                    <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                          <span className="font-semibold text-[var(--text)]">
                            PLATE {project.index}
                          </span>
                          <span className="text-[var(--text-muted)]">/</span>
                          <span className="text-[var(--text-muted)]">
                            {project.context}
                          </span>
                          {isHighlighted ? (
                            <span className="rounded-md border border-[var(--border-strong)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[var(--text)]">
                              ● Primary
                            </span>
                          ) : null}
                        </div>

                        <h3
                          className="font-serif font-normal leading-[1.0] tracking-[-0.02em] text-[var(--text)]"
                          style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.65rem)" }}
                        >
                          <Link
                            href={`/projects/${project.slug}/`}
                            className="transition-opacity hover:opacity-75"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-3 text-sm leading-[1.65] text-[var(--text-body)] sm:text-[15px]">
                          {project.summary}
                        </p>

                        <div className="panel-nested mt-5 inline-flex flex-wrap items-baseline gap-3 px-4 py-2.5">
                          <span className="font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
                            {project.headlineStat.value}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                            {project.headlineStat.label}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="mb-4 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 7).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-body)]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.stack.length > 7 ? (
                            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                              +{project.stack.length - 7}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            href={`/projects/${project.slug}/`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--text)] bg-[var(--text)] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85"
                          >
                            Read plate
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
                            >
                              GitHub
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text)]">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.codeBadge ?? "Code coming soon"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0 lg:col-span-6">
                      <CardVisual project={project} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
