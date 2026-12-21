"use client";

import { useMemo } from "react";
import { SKILL_GROUPS } from "@/data/skills";
import { usePortfolioFocus } from "./focus-context";
import { SectionHeading } from "./section-heading";

const LLM_CATEGORIES = [
  "Frameworks",
  "Core Concepts",
  "Languages",
  "Data & ML Tools",
  "Developer Tools",
];

const DATA_CATEGORIES = [
  "Data & ML Tools",
  "Core Concepts",
  "Languages",
  "Frameworks",
  "Developer Tools",
];

const LLM_SKILLS = new Set([
  "Python",
  "PyTorch",
  "Hugging Face Transformers",
  "LangChain",
  "LangGraph",
  "FastAPI",
  "ChromaDB",
  "FAISS",
  "RAG",
  "QLoRA",
  "LLM Evaluation",
]);

const DATA_SKILLS = new Set([
  "Python",
  "C++",
  "NumPy",
  "Pandas",
  "SciPy",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "Scikit-learn",
  "Jupyter Notebook",
  "Recommendation Systems",
  "Statistical Hypothesis Testing",
  "Probability",
  "Regression",
  "Classification",
  "Clustering",
  "EDA",
  "Data Visualization",
  "Model Evaluation",
  "Hyperparameter Tuning",
]);

export function SkillsSection() {
  const { focus } = usePortfolioFocus();

  const orderedGroups = useMemo(() => {
    const order = focus === "llm" ? LLM_CATEGORIES : DATA_CATEGORIES;
    return [...SKILL_GROUPS].sort(
      (a, b) => order.indexOf(a.category) - order.indexOf(b.category)
    );
  }, [focus]);

  const highlighted = focus === "llm" ? LLM_SKILLS : DATA_SKILLS;

  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Stack"
          whisper="grouped, not scored"
          title="Skills"
          description="Reordered and highlighted to match the active focus switch above — zero arbitrary progress bars."
          aside={
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              ■ Highlighted: {focus === "llm" ? "LLM systems" : "Data & RecSys"}
            </div>
          }
        />

        <div className="panel divide-y divide-[var(--border)] overflow-hidden">
          {orderedGroups.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-6"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] sm:col-span-3">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2 sm:col-span-9">
                {group.items.map((item) => {
                  const isHot = highlighted.has(item);
                  return (
                    <li
                      key={item}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                        isHot
                          ? "border-[var(--text)] bg-[var(--text)] font-medium text-[var(--bg)]"
                          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-body)]"
                      }`}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
