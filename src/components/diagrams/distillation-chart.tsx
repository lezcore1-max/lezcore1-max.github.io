const MODELS = [
  { name: "Prompted Qwen2.5-1.5B", em: 42.0, ciLow: 35, ciHigh: 49, tag: "no tuning", style: "dot" as const },
  { name: "DistilBERT (3-head)", em: 70.5, ciLow: 64, ciHigh: 76, tag: "encoder ref", style: "alt" as const },
  { name: "Teacher API (Gemini)", em: 88.0, ciLow: 84, ciHigh: 92, tag: "$0.842/1K", style: "hatch" as const },
  { name: "GGUF Q4_K_M (CPU)", em: 90.0, ciLow: 86, ciHigh: 94, tag: "$0.000/1K", style: "alt" as const },
  { name: "Fine-tuned / vLLM", em: 92.0, ciLow: 88, ciHigh: 96, tag: "$0.020/1K", style: "solid" as const },
];

export function DistillationChart({ compact = false }: { compact?: boolean }) {
  const rows = compact
    ? MODELS.filter((m) =>
        [
          "Prompted Qwen2.5-1.5B",
          "Teacher API (Gemini)",
          "Fine-tuned / vLLM",
        ].includes(m.name)
      )
    : MODELS;

  return (
    <div className="space-y-4">
      <div className="panel-nested p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span>Exact match (n=200 AI-reviewed)</span>
          <span>95% bootstrap CI</span>
        </div>
        <div className="space-y-3">
          {rows.map((m) => (
            <div key={m.name} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className={m.style === "solid" ? "font-semibold text-[var(--text)]" : "text-[var(--text-body)]"}>
                  {m.name}
                  {!compact ? (
                    <span className="ml-2 font-mono text-[10px] text-[var(--text-muted)]">
                      {m.tag}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--text)]">
                  {m.em.toFixed(1)}%{" "}
                  <span className="font-normal text-[10px] text-[var(--text-muted)]">
                    ({m.ciLow}–{m.ciHigh})
                  </span>
                </span>
              </div>
              <div
                className="relative h-3.5 w-full overflow-hidden rounded-sm border border-[var(--border)]"
                style={{ backgroundColor: "var(--bar-track)" }}
              >
                <div
                  className={
                    m.style === "hatch"
                      ? "hatch-bar h-full"
                      : m.style === "dot"
                        ? "dot-bar h-full"
                        : "h-full"
                  }
                  style={{
                    width: `${m.em}%`,
                    ...(m.style === "solid"
                      ? { backgroundColor: "var(--bar-fill)" }
                      : m.style === "alt"
                        ? { backgroundColor: "var(--bar-fill-alt)" }
                        : {}),
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 h-[1.5px] -translate-y-1/2 bg-[var(--text)]"
                  style={{ left: `${m.ciLow}%`, width: `${m.ciHigh - m.ciLow}%` }}
                >
                  <span className="absolute -top-[4px] left-0 h-2.5 w-[1.5px] bg-[var(--text)]" />
                  <span className="absolute -top-[4px] right-0 h-2.5 w-[1.5px] bg-[var(--text)]" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--border)] pt-2.5 font-mono text-[10px] text-[var(--text-muted)]">
          <span>■ solid: fine-tuned vLLM</span>
          <span>▤ hatch: teacher API</span>
          <span>░ dot: prompted student</span>
        </div>
      </div>

      {!compact ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="panel-nested px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                p95 latency
              </div>
              <div className="mt-1 font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
                9.13 → 1.00 s
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-body)]">
                9.1× faster vs teacher
              </div>
            </div>
            <div className="panel-nested px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Cost / 1K req
              </div>
              <div className="mt-1 font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
                $0.842 → $0.020
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-body)]">
                42× lower (g4dn.xlarge)
              </div>
            </div>
            <div className="panel-nested px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Locust (10 users)
              </div>
              <div className="mt-1 font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
                7.29 req/s
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                0.873 s p50 · 0.00% errors
              </div>
            </div>
          </div>

          <div className="panel-nested overflow-x-auto p-3">
            <svg
              viewBox="0 0 840 210"
              className="h-auto w-full min-w-[660px]"
              role="img"
              aria-label="Ticket-to-JSON distillation and serving architecture"
            >
              <title>Ticket-to-JSON Distillation Architecture</title>
              <desc>
                Bitext raw messages are deduplicated and split 3000/300/200, labeled with Gemini 3.5 Flash-Lite, evaluated on 200 AI-reviewed test tickets, distilled into Qwen2.5-1.5B via QLoRA, merged, and served via both Docker vLLM + FastAPI and CPU GGUF Q4_K_M.
              </desc>
              <defs>
                <pattern id="dt-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text)" strokeOpacity="0.22" strokeWidth="1.4" />
                </pattern>
                <marker id="dt-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-body)" />
                </marker>
              </defs>
              <g fontFamily="var(--font-mono)" fontSize="10.5">
                <rect x="12" y="70" width="114" height="68" rx="10" fill="var(--surface)" stroke="var(--border)" />
                <text x="69" y="99" textAnchor="middle" fill="var(--text)" fontWeight="600">Bitext Raw</text>
                <text x="69" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">26,872 → 3,500</text>

                <rect x="152" y="70" width="132" height="68" rx="10" fill="url(#dt-hatch)" stroke="var(--text-body)" />
                <text x="218" y="97" textAnchor="middle" fill="var(--text)" fontWeight="600">Teacher Labels</text>
                <text x="218" y="114" textAnchor="middle" fill="var(--text-body)" fontSize="9.5">Gemini 3.5 Flash-Lite</text>
                <text x="218" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="9">batch 20 · prompt v3</text>

                <rect x="310" y="70" width="130" height="68" rx="10" fill="var(--surface)" stroke="var(--border)" />
                <text x="375" y="97" textAnchor="middle" fill="var(--text)" fontWeight="600">Leak-Free Split</text>
                <text x="375" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">3000 / 300 / 200</text>
                <text x="375" y="128" textAnchor="middle" fill="var(--text)" fontSize="9">AI-reviewed test</text>

                <rect x="466" y="70" width="136" height="68" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="534" y="97" textAnchor="middle" fill="var(--text)" fontWeight="600">QLoRA (r=16)</text>
                <text x="534" y="114" textAnchor="middle" fill="var(--text-body)" fontSize="9.5">Qwen2.5-1.5B NF4</text>
                <text x="534" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="9">ckpt-376 · 292 tok</text>

                <rect x="640" y="22" width="186" height="68" rx="10" fill="var(--text)" stroke="var(--text)" strokeWidth="1.5" />
                <text x="733" y="48" textAnchor="middle" fill="var(--bg)" fontWeight="700">vLLM + FastAPI (Docker)</text>
                <text x="733" y="65" textAnchor="middle" fill="var(--bg)" fontSize="9.5">guided JSON · 92.0% EM</text>
                <text x="733" y="79" textAnchor="middle" fill="var(--bg)" fontSize="9">1.00s p95 · $0.020/1K</text>

                <rect x="640" y="118" width="186" height="68" rx="10" fill="var(--surface)" stroke="var(--border)" strokeDasharray="4 3" />
                <text x="733" y="144" textAnchor="middle" fill="var(--text)" fontWeight="600">GGUF Q4_K_M (CPU)</text>
                <text x="733" y="161" textAnchor="middle" fill="var(--text-body)" fontSize="9.5">940 MiB · 90.0% EM</text>
                <text x="733" y="175" textAnchor="middle" fill="var(--text-muted)" fontSize="9">2.41s p95 · $0.000/1K</text>
              </g>
              <g fill="none" stroke="var(--text-body)" strokeWidth="1.35" markerEnd="url(#dt-arrow)">
                <line x1="126" y1="104" x2="150" y2="104" />
                <line x1="284" y1="104" x2="308" y2="104" />
                <line x1="440" y1="104" x2="464" y2="104" />
                <path d="M 602 92 C 620 92, 620 56, 638 56" />
                <path d="M 602 116 C 620 116, 620 152, 638 152" />
              </g>
            </svg>
          </div>
        </>
      ) : null}
    </div>
  );
}
