"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROFILE, type HeroMetric } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { withBasePath } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { usePortfolioFocus } from "./focus-context";

const TICKER_ITEMS = [
  "LLM evaluation",
  "QLoRA fine-tuning",
  "RAG",
  "Recommender systems",
] as const;

function CountUpPanel({
  metric,
  index,
}: {
  metric: HeroMetric;
  index: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    `${metric.prefix ?? ""}${metric.target.toFixed(metric.decimals)}${metric.suffix}`
  );

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;
    const controls = animate(0, metric.target, {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(
          `${metric.prefix ?? ""}${latest.toFixed(metric.decimals)}${metric.suffix}`
        );
      },
      onComplete: () => {
        setDisplay(
          `${metric.prefix ?? ""}${metric.target.toFixed(metric.decimals)}${metric.suffix}`
        );
      },
    });
    return () => controls.stop();
  }, [inView, metric, shouldReduceMotion]);

  return (
    <div className="panel-featured flex h-full flex-col justify-between p-5">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <span>FIG 0{index + 1}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text)]" aria-hidden="true" />
      </div>
      <div className="mt-5">
        <span
          ref={ref}
          className="block font-serif text-5xl leading-none tracking-[-0.02em] text-[var(--text)] tabular-nums sm:text-[56px]"
        >
          {display}
        </span>
        <span className="mt-2.5 block font-mono text-[11px] uppercase leading-snug tracking-[0.08em] text-[var(--text-muted)]">
          {metric.label}
        </span>
        <span className="mt-1 block font-mono text-[10.5px] text-[var(--text-body)]">
          {metric.detail}
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const { focus, setFocus } = usePortfolioFocus();

  return (
    <section
      id="top"
      className="section-grid border-b border-[var(--border)] bg-[var(--bg)] pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top meta line & two-way focus switch */}
        <div className="mb-10 flex flex-col gap-4 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            B.Tech, IIT Roorkee · {PROFILE.education[0].year} · {PROJECTS.length} projects
          </p>

          <div
            role="group"
            aria-label="Reorder and highlight portfolio focus"
            className="inline-flex max-w-full flex-wrap rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1 font-mono text-[11px]"
          >
            <button
              type="button"
              aria-pressed={focus === "llm"}
              onClick={() => setFocus("llm")}
              className={`rounded-lg px-3 py-1.5 uppercase tracking-[0.1em] transition-colors ${
                focus === "llm"
                  ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              LLM systems
            </button>
            <button
              type="button"
              aria-pressed={focus === "data"}
              onClick={() => setFocus("data")}
              className={`rounded-lg px-3 py-1.5 uppercase tracking-[0.1em] transition-colors ${
                focus === "data"
                  ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              Data and recommenders
            </button>
          </div>
        </div>

        {/* Script whisper + Monumental Serif Name */}
        <div>
          <p className="font-script text-3xl leading-none text-[var(--text-body)] sm:text-4xl">
            hello, my name is
          </p>
          <h1
            className="mt-2 font-serif font-normal leading-[0.88] tracking-[-0.03em] text-[var(--text)]"
            style={{ fontSize: "clamp(3.25rem, 10.5vw, 9rem)" }}
          >
            {PROFILE.name}
          </h1>
        </div>

        {/* LED Dot-Matrix Marquee Ticker Badge */}
        <div
          className="led-marquee-wrap mt-8 max-w-full overflow-hidden rounded-2xl border border-[var(--border-strong)]"
          style={{ boxShadow: "var(--top-highlight)" }}
          aria-label="Core focus areas: LLM evaluation, QLoRA fine-tuning, RAG, Recommender systems"
        >
          <div className="led-matrix flex items-center py-3">
            <div className="led-marquee-track font-mono text-xs uppercase tracking-[0.22em] text-[var(--text)] sm:text-[13px]">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  aria-hidden={idx >= TICKER_ITEMS.length}
                  className={`inline-flex items-center gap-6 px-4 whitespace-nowrap ${
                    idx >= TICKER_ITEMS.length ? "led-marquee-clone" : ""
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--text)]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span
                  key={`clone-${item}-${idx}`}
                  aria-hidden="true"
                  className="led-marquee-clone inline-flex items-center gap-6 px-4 whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--text)]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Headline + CTAs */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-lg font-medium leading-snug text-[var(--text)] sm:text-xl">
              {PROFILE.headline}
            </p>
            <p className="mt-2.5 max-w-xl text-sm leading-[1.65] text-[var(--text-body)] sm:text-[15px]">
              {PROFILE.subline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
            <Link
              href="#projects"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--text)] bg-[var(--text)] px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85"
            >
              View work
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <a
              href={withBasePath(PROFILE.resumePdfPath)}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text)] transition-colors hover:bg-[var(--text)] hover:text-[var(--bg)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Résumé PDF
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-body)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* 4 Featured Headline Metrics */}
        <div
          aria-label="Key measured results"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROFILE.heroMetrics.map((metric, idx) => (
            <CountUpPanel key={metric.id} metric={metric} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
