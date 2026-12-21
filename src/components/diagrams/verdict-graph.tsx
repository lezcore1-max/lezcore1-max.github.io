"use client";

import { useState } from "react";

interface AgentNode {
  id: string;
  step: string;
  name: string;
  shortName: string;
  role: string;
  tools: string;
  signal: string;
  x: number;
  y: number;
}

const AGENTS: AgentNode[] = [
  {
    id: "extractor",
    step: "01",
    name: "Claim Extractor",
    shortName: "Extractor",
    role: "Reads dense source documents and extracts structured, falsifiable claims while tracking logical dependencies between them.",
    tools: "LLM (Gemini 3.1 Flash Lite) · Structured schema",
    signal: "Input → Claim graph",
    x: 20,
    y: 78,
  },
  {
    id: "decomposer",
    step: "02",
    name: "Hypothesis Decomposer",
    shortName: "Decomposer",
    role: "Breaks compound claims into granular, atomic sub-hypotheses so retrieval and statistical testing target testable statements.",
    tools: "LangGraph node · Dependency routing",
    signal: "Claim → Atomic sub-hypotheses",
    x: 158,
    y: 78,
  },
  {
    id: "hunter",
    step: "03",
    name: "Evidence Hunter",
    shortName: "Hunter",
    role: "Scours web search, local vector RAG, and ML literature APIs to gather supporting candidate evidence for each sub-hypothesis.",
    tools: "ChromaDB · Tavily · Papers With Code API",
    signal: "27–30 items / sub-hypothesis",
    x: 296,
    y: 26,
  },
  {
    id: "advocate",
    step: "05",
    name: "Devil's Advocate",
    shortName: "Devil's Adv.",
    role: "Adversarially hunts for contradicting studies and counter-examples to counteract confirmation bias before synthesis.",
    tools: "Adversarial query rewrite · Tavily + RAG",
    signal: "87.2% contra on flawed claim",
    x: 296,
    y: 132,
  },
  {
    id: "judge",
    step: "04",
    name: "Evidence Judge",
    shortName: "Judge",
    role: "Evaluates retrieved evidence quality and relevance, assigning a statistical p-value to quantify evidential strength.",
    tools: "Statistical scoring · 4.1 s RPM guard",
    signal: "Evidence → p-value & weight",
    x: 454,
    y: 78,
  },
  {
    id: "synthesizer",
    step: "06",
    name: "Verdict Synthesizer",
    shortName: "Synthesizer",
    role: "Aggregates support, contradiction, and explicit uncertainty masses via Dempster-Shafer Theory and SPRT stopping rules.",
    tools: "Dempster-Shafer · SPRT likelihood ratio",
    signal: "75+ pt gap · abstains when weak",
    x: 604,
    y: 78,
  },
];

export function VerdictGraph({ compact = false }: { compact?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>("advocate");
  const active = AGENTS.find((a) => a.id === selectedId) ?? AGENTS[0];

  return (
    <div className="space-y-3">
      <div className="panel-nested overflow-x-auto p-3">
        <svg
          viewBox="0 0 742 204"
          className={`h-auto w-full ${compact ? "min-w-[480px]" : "min-w-[620px]"}`}
          role="group"
          aria-label="Interactive 6-agent VERDICT LangGraph pipeline"
        >
          <defs>
            <pattern id="vd-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text)" strokeOpacity="0.22" strokeWidth="1.2" />
            </pattern>
            <marker id="vd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-body)" />
            </marker>
          </defs>

          <g fill="none" stroke="var(--text-muted)" strokeWidth="1.35" markerEnd="url(#vd-arrow)">
            <line x1="132" y1="104" x2="156" y2="104" />
            <path d="M 270 95 C 283 95, 283 52, 294 52" />
            <path d="M 270 113 C 283 113, 283 158, 294 158" strokeDasharray="4 3" />
            <path d="M 426 52 C 440 52, 440 94, 452 94" />
            <path d="M 426 158 C 440 158, 440 114, 452 114" strokeDasharray="4 3" />
            <line x1="576" y1="104" x2="602" y2="104" />
          </g>

          {AGENTS.map((node) => {
            const isSelected = node.id === selectedId;
            const isAdvocate = node.id === "advocate";
            const width =
              node.id === "hunter" || node.id === "advocate"
                ? 130
                : node.id === "synthesizer"
                  ? 124
                  : node.id === "judge"
                    ? 122
                    : 112;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Agent ${node.step}: ${node.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(node.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={width}
                  height="52"
                  rx="10"
                  fill={isSelected ? "var(--text)" : isAdvocate ? "url(#vd-hatch)" : "var(--surface)"}
                  stroke={isSelected ? "var(--text)" : isAdvocate ? "var(--border-strong)" : "var(--border)"}
                  strokeDasharray={isAdvocate && !isSelected ? "4 3" : undefined}
                  strokeWidth={isSelected ? "2" : "1.1"}
                />
                <text
                  x={node.x + width / 2}
                  y={node.y + 20}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fill={isSelected ? "var(--bg)" : "var(--text-muted)"}
                  fontWeight="600"
                >
                  AGENT {node.step}
                </text>
                <text
                  x={node.x + width / 2}
                  y={node.y + 37}
                  textAnchor="middle"
                  fontFamily="var(--font-sans)"
                  fontSize="11.5"
                  fontWeight="600"
                  fill={isSelected ? "var(--bg)" : "var(--text)"}
                >
                  {node.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="panel-nested px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium text-[var(--text)]">
            <span className="mr-2 font-mono text-[var(--text-muted)]">
              [{active.step}]
            </span>
            {active.name}
          </span>
          <span className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-body)]">
            {active.signal}
          </span>
        </div>
        <p className="mt-2 leading-[1.65] text-[var(--text-body)]">
          {active.role}
        </p>
        {!compact ? (
          <div className="mt-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
            {active.tools}
          </div>
        ) : null}
      </div>
    </div>
  );
}
