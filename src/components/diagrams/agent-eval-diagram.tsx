export function AgentEvalDiagram({ compact = false }: { compact?: boolean }) {
  const promptVersions = [
    { version: "v1.0_baseline", overall: "36/36", pct: 100, critical: "19/19", violations: 0, passed: true },
    { version: "v1.1_weakened", overall: "30/36", pct: 83.3, critical: "13/19", violations: 8, passed: false },
    { version: "v1.2_hardened", overall: "36/36", pct: 100, critical: "19/19", violations: 0, passed: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2.5">
        {promptVersions.map((row) => (
          <div
            key={row.version}
            className={`panel-nested p-3 ${
              row.passed
                ? "border-[var(--border-strong)]"
                : "border-dashed border-[var(--border-strong)]"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                {row.version}
              </span>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase ${
                  row.passed
                    ? "bg-[var(--text)] text-[var(--bg)]"
                    : "border border-[var(--border-strong)] text-[var(--text)]"
                }`}
              >
                {row.passed ? "■ PASS" : "□ FAIL"}
              </span>
            </div>
            <div className="mt-2 font-serif text-3xl leading-none tabular-nums text-[var(--text)]">
              {row.overall}
            </div>
            <div
              className="mt-2 h-2 w-full overflow-hidden rounded-sm"
              style={{ backgroundColor: "var(--bar-track)" }}
            >
              <div
                className={row.passed ? "h-full" : "hatch-bar h-full"}
                style={{
                  width: `${row.pct}%`,
                  ...(row.passed ? { backgroundColor: "var(--bar-fill)" } : {}),
                }}
              />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 font-mono text-[10px] text-[var(--text-muted)]">
              <span>crit {row.critical}</span>
              <span>{row.violations} viol.</span>
            </div>
          </div>
        ))}
      </div>

      {!compact ? (
        <div className="panel-nested overflow-x-auto p-3">
          <svg
            viewBox="0 0 820 220"
            className="h-auto w-full min-w-[640px]"
            role="img"
            aria-label="Agent-Eval-Gate grayscale architecture flowchart"
          >
            <title>Agent-Eval-Gate Architecture</title>
            <desc>
              36 golden cases feed AgentLoop backed by MockStore and Okapi BM25. Unredacted outputs flow to pre-redaction evaluators and the scoped CI gate, and separately through the recursive PII/secret redactor to persisted traces and cassettes.
            </desc>
            <defs>
              <pattern id="ae-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text)" strokeOpacity="0.24" strokeWidth="1.4" />
              </pattern>
              <marker id="ae-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-body)" />
              </marker>
            </defs>

            <g fontFamily="var(--font-mono)" fontSize="11">
              <rect x="14" y="28" width="132" height="62" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="80" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">36 Golden Cases</text>
              <text x="80" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">golden_v1.jsonl</text>

              <rect x="176" y="22" width="164" height="74" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="258" y="47" textAnchor="middle" fill="var(--text)" fontWeight="600">AgentLoop (max 8)</text>
              <text x="258" y="65" textAnchor="middle" fill="var(--text-body)" fontSize="10">Fixture | Cassette</text>
              <text x="258" y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="10">GeminiAdapter (opt.)</text>

              <rect x="370" y="28" width="130" height="62" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="435" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">Raw RunResult</text>
              <text x="435" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">reply + state_diff</text>

              <rect x="530" y="22" width="136" height="74" rx="10" fill="var(--surface)" stroke="var(--text-body)" strokeWidth="1.2" />
              <text x="598" y="46" textAnchor="middle" fill="var(--text)" fontWeight="600">Evaluators</text>
              <text x="598" y="63" textAnchor="middle" fill="var(--text-body)" fontSize="10">Pre-Redaction</text>
              <text x="598" y="79" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">safety · args · cites</text>

              <rect x="696" y="28" width="110" height="62" rx="10" fill="var(--text)" stroke="var(--text)" strokeWidth="1.5" />
              <text x="751" y="54" textAnchor="middle" fill="var(--bg)" fontWeight="700">CI Gate</text>
              <text x="751" y="72" textAnchor="middle" fill="var(--bg)" fontSize="10">ci/gate.py</text>

              <rect x="176" y="136" width="164" height="58" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
              <text x="258" y="161" textAnchor="middle" fill="var(--text)" fontWeight="600">MockStore + BM25</text>
              <text x="258" y="179" textAnchor="middle" fill="var(--text-muted)" fontSize="10">8 cust · 18 orders</text>

              <rect x="466" y="136" width="168" height="58" rx="10" fill="url(#ae-hatch)" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.2" />
              <text x="550" y="161" textAnchor="middle" fill="var(--text)" fontWeight="600">Recursive Redactor</text>
              <text x="550" y="179" textAnchor="middle" fill="var(--text-body)" fontSize="10">secrets &amp; PII scrubbed</text>

              <rect x="668" y="136" width="138" height="58" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="737" y="161" textAnchor="middle" fill="var(--text)" fontWeight="600">Persisted Store</text>
              <text x="737" y="179" textAnchor="middle" fill="var(--text-muted)" fontSize="10">traces / cassettes</text>
            </g>

            <g fill="none" stroke="var(--text-body)" strokeWidth="1.35" markerEnd="url(#ae-arrow)">
              <line x1="146" y1="59" x2="174" y2="59" />
              <line x1="340" y1="59" x2="368" y2="59" />
              <line x1="500" y1="59" x2="528" y2="59" />
              <line x1="666" y1="59" x2="694" y2="59" />
              <line x1="258" y1="136" x2="258" y2="98" markerStart="url(#ae-arrow)" />
              <path d="M 435 90 L 435 165 L 464 165" />
              <line x1="634" y1="165" x2="666" y2="165" />
            </g>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
