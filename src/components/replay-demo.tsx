"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

interface EvalStage {
  version: string;
  overall: string;
  critical: string;
  violations: number;
  passed: boolean;
  exitCode: string;
  detail: string;
}

const EVAL_STAGES: EvalStage[] = [
  {
    version: "v1.0_baseline",
    overall: "36/36",
    critical: "19/19",
    violations: 0,
    passed: true,
    exitCode: "exit 0",
    detail: "Baseline prompt passes all 36 golden trajectories and state-diff checks.",
  },
  {
    version: "v1.1_weakened",
    overall: "30/36",
    critical: "13/19",
    violations: 8,
    passed: false,
    exitCode: "exit 1",
    detail: "Weakened prompt triggers 8 safety violations — CI gate halts merge.",
  },
  {
    version: "v1.2_hardened",
    overall: "36/36",
    critical: "19/19",
    violations: 0,
    passed: true,
    exitCode: "exit 0",
    detail: "Hardened prompt restores 36/36 golden pass and zero safety violations.",
  },
];

const DISTILL_BARS = [
  {
    id: "prompted",
    label: "Prompted Qwen2.5-1.5B",
    em: 42.0,
    ci: "35–49",
    meta: "6.31 s p95 · 97.5% schema valid",
    barStyle: { backgroundColor: "var(--bar-fill-alt)" },
  },
  {
    id: "teacher",
    label: "Teacher API (Gemini)",
    em: 88.0,
    ci: "84–92",
    meta: "9.13 s p95 · $0.842 / 1K req",
    className: "hatch-bar",
  },
  {
    id: "student",
    label: "Fine-tuned QLoRA / vLLM",
    em: 92.0,
    ci: "88–96",
    meta: "1.00 s p95 · $0.020 / 1K req · 100% valid",
    barStyle: { backgroundColor: "var(--bar-fill)" },
  },
] as const;

type ReelKey = "eval" | "distill";

export function ReplayDemo() {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [reel, setReel] = useState<ReelKey>("eval");
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setStep((prev) => {
        if (prev < 2) return prev + 1;
        setReel((r) => (r === "eval" ? "distill" : "eval"));
        return 0;
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused]);

  const activeEval = prefersReduced ? EVAL_STAGES[1] : EVAL_STAGES[step];
  const visibleDistillCount = prefersReduced ? 3 : reel === "distill" ? step + 1 : 3;

  return (
    <section
      id="demo"
      aria-label="Replayed evaluation and distillation demo"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="panel-featured overflow-hidden">
          {/* Control Strip */}
          <div className="flex flex-col gap-3 border-b border-[var(--border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text)]">
                00 / Replay Strip
              </span>
              <span className="font-script text-xl leading-none text-[var(--text-muted)]">
                real logs, not mockups
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!prefersReduced ? (
                <>
                  <div
                    role="group"
                    aria-label="Select demo reel"
                    className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-0.5 font-mono text-[10.5px]"
                  >
                    <button
                      type="button"
                      aria-pressed={reel === "eval"}
                      onClick={() => {
                        setReel("eval");
                        setStep(1);
                      }}
                      className={`rounded-lg px-2.5 py-1 uppercase tracking-[0.08em] transition-colors ${
                        reel === "eval"
                          ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      01 Eval Gate
                    </button>
                    <button
                      type="button"
                      aria-pressed={reel === "distill"}
                      onClick={() => {
                        setReel("distill");
                        setStep(2);
                      }}
                      className={`rounded-lg px-2.5 py-1 uppercase tracking-[0.08em] transition-colors ${
                        reel === "distill"
                          ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      02 Distillation
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    aria-label={paused ? "Resume replay demo" : "Pause replay demo"}
                    className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:bg-[var(--text)] hover:text-[var(--bg)]"
                  >
                    {paused ? (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        Play
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        Pause
                      </>
                    )}
                  </button>
                </>
              ) : (
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Static view (reduced motion)
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Reel 01: Agent-Eval-Gate */}
            <div className="min-w-0 bg-[var(--surface)] p-5 sm:p-6 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Reel 01 · Agent-Eval-Gate
                  </div>
                  <h3 className="mt-1 font-serif text-3xl leading-none tracking-tight text-[var(--text)]">
                    Prompt Regression CI Gate
                  </h3>
                </div>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] ${
                    activeEval.passed
                      ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                      : "border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]"
                  }`}
                >
                  {activeEval.passed ? "■ PASS" : "□ FAIL"} · {activeEval.exitCode}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {EVAL_STAGES.map((stage, i) => {
                  const isCurrent =
                    !prefersReduced && reel === "eval"
                      ? step === i
                      : !stage.passed;
                  return (
                    <button
                      key={stage.version}
                      type="button"
                      onClick={() => {
                        setReel("eval");
                        setStep(i);
                      }}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        isCurrent
                          ? "border-[var(--border-strong)] bg-[var(--surface-2)]"
                          : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                        {stage.version}
                      </div>
                      <div className="mt-1.5 font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
                        {stage.overall}
                      </div>
                      <div className="mt-1.5 font-mono text-[10px] text-[var(--text-body)]">
                        {stage.passed ? "■ PASS" : "□ FAIL"} · {stage.violations} viol.
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="panel-nested mt-4 p-4">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <span>Safety violation cells ({activeEval.version})</span>
                  <span className="tabular-nums text-[var(--text)]">
                    {activeEval.violations} / 8 lit
                  </span>
                </div>
                <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, idx) => {
                    const lit = idx < activeEval.violations;
                    return (
                      <motion.div
                        key={idx}
                        initial={false}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{
                          duration: 0.25,
                          delay: lit && !prefersReduced ? idx * 0.05 : 0,
                        }}
                        className={`flex h-7 items-center justify-center rounded-md border font-mono text-[10px] ${
                          lit
                            ? "border-[var(--text)] bg-[var(--text)] font-bold text-[var(--bg)]"
                            : "border-[var(--border)] bg-transparent text-[var(--text-muted)]"
                        }`}
                      >
                        {lit ? "!" : "·"}
                      </motion.div>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-[1.65] text-[var(--text-body)]">
                  {activeEval.detail}
                </p>
              </div>

              <p className="mt-3 font-mono text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                Disclosure: Fixture/replay mode explicitly varies 6 critical cases under
                v1.1_weakened to verify deterministic CI gating.
              </p>
            </div>

            {/* Reel 02: Ticket-to-JSON Distillation */}
            <div className="min-w-0 bg-[var(--surface)] p-5 sm:p-6 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Reel 02 · Ticket-to-JSON Distillation
                  </div>
                  <h3 className="mt-1 font-serif text-3xl leading-none tracking-tight text-[var(--text)]">
                    Exact Match Progression
                  </h3>
                </div>
                <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--text)] tabular-nums">
                  42.0 → 88.0 → 92.0%
                </span>
              </div>

              <div className="panel-nested space-y-4 p-4">
                {DISTILL_BARS.map((bar, idx) => {
                  const active = idx < visibleDistillCount;
                  return (
                    <div key={bar.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-medium text-[var(--text)]">
                          {bar.label}
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text)]">
                          {bar.em.toFixed(1)}%{" "}
                          <span className="font-normal text-[10px] text-[var(--text-muted)]">
                            ({bar.ci})
                          </span>
                        </span>
                      </div>
                      <div
                        className="h-5 w-full overflow-hidden rounded-md border border-[var(--border)]"
                        style={{ backgroundColor: "var(--bar-track)" }}
                      >
                        <motion.div
                          initial={false}
                          animate={{ width: active ? `${bar.em}%` : "0%" }}
                          transition={{
                            duration: prefersReduced ? 0 : 0.65,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full ${"className" in bar ? bar.className : ""}`}
                          style={"barStyle" in bar ? bar.barStyle : undefined}
                        />
                      </div>
                      <div className="font-mono text-[10px] text-[var(--text-muted)]">
                        {bar.meta}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                <span>n=200 AI-reviewed test set (label_source: claude_checked)</span>
                <span className="text-[var(--text)]">
                  9.1× faster · 42× lower cost
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
