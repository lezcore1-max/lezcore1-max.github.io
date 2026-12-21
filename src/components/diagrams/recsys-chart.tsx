export function RecSysChart({ compact = false }: { compact?: boolean }) {
  const models = [
    { label: "Item-CF (sparse)", map10: 0.3442, ndcg10: 0.5028, rmse: 0.947, latency: "1.86 s", style: "dot" as const },
    { label: "SVD (tuned)", map10: 0.3581, ndcg10: 0.5018, rmse: 0.8113, latency: "0.42 s", style: "alt" as const },
    { label: "User-CF (sparse)", map10: 0.3949, ndcg10: 0.5453, rmse: 0.8478, latency: "3.66 s", style: "hatch" as const },
    { label: "Hybrid (SVD + CF)", map10: 0.4407, ndcg10: 0.5817, rmse: 0.8473, latency: "2.06 s", style: "solid" as const },
  ];

  const rows = models;

  return (
    <div className="space-y-4">
      <div className="panel-nested p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span>MAP@10 from results/metrics.json</span>
          <span>scale 0–0.50</span>
        </div>
        <div className="space-y-3">
          {rows.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className={m.style === "solid" ? "font-semibold text-[var(--text)]" : "text-[var(--text-body)]"}>
                  {m.label}
                  {!compact ? (
                    <span className="ml-2 font-mono text-[10px] text-[var(--text-muted)]">
                      NDCG {m.ndcg10.toFixed(4)} · RMSE {m.rmse.toFixed(4)} · {m.latency}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--text)]">
                  {m.map10.toFixed(4)}
                </span>
              </div>
              <div
                className="h-3.5 w-full overflow-hidden rounded-sm border border-[var(--border)]"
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
                    width: `${(m.map10 / 0.5) * 100}%`,
                    ...(m.style === "solid"
                      ? { backgroundColor: "var(--bar-fill)" }
                      : m.style === "alt"
                        ? { backgroundColor: "var(--bar-fill-alt)" }
                        : {}),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--border)] pt-2.5 font-mono text-[10.5px] text-[var(--text-muted)]">
          <span>Hybrid NDCG@10: <strong className="text-[var(--text)]">0.5817</strong></span>
          <span>Best RMSE: <strong className="text-[var(--text)]">0.8113</strong> (SVD, 0.42 s)</span>
        </div>
        <p className="mt-1.5 font-mono text-[10px] text-[var(--text-muted)]">
          Hybrid MAP@10 gain: +11.6% vs User-CF (0.3949), +23.1% vs SVD (0.3581).
        </p>
      </div>

      {!compact ? (
        <div className="panel-nested overflow-x-auto p-3">
          <svg
            viewBox="0 0 800 185"
            className="h-auto w-full min-w-[600px]"
            role="img"
            aria-label="Recommendation Systems hybrid architecture"
          >
            <title>SVD + Collaborative Filtering Hybrid Recommender Architecture</title>
            <desc>
              A ~2.1M rating sparse matrix feeds both tuned SVD and scipy.sparse collaborative filtering branches, fused into a Hybrid ranker evaluated on MAP@10, Precision@10, NDCG@10, RMSE, and latency.
            </desc>
            <defs>
              <pattern id="rs-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="var(--text)" fillOpacity="0.28" />
              </pattern>
              <marker id="rs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-body)" />
              </marker>
            </defs>
            <g fontFamily="var(--font-mono)" fontSize="10.5">
              <rect x="16" y="58" width="166" height="68" rx="10" fill="url(#rs-dots)" stroke="var(--border)" />
              <text x="99" y="86" textAnchor="middle" fill="var(--text)" fontWeight="600">Sparse Matrix</text>
              <text x="99" y="103" textAnchor="middle" fill="var(--text-body)" fontSize="9.5">~2.1M ratings</text>
              <text x="99" y="117" textAnchor="middle" fill="var(--text-muted)" fontSize="9">5,000 users × 2,000 movies</text>

              <rect x="234" y="18" width="186" height="62" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="327" y="44" textAnchor="middle" fill="var(--text)" fontWeight="600">Tuned SVD</text>
              <text x="327" y="61" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">RMSE 0.8113 · 0.42 s/user</text>

              <rect x="234" y="104" width="186" height="62" rx="10" fill="var(--surface)" stroke="var(--border)" strokeDasharray="4 3" />
              <text x="327" y="130" textAnchor="middle" fill="var(--text)" fontWeight="600">scipy.sparse CF</text>
              <text x="327" y="147" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">User 3.66 s · Item 1.86 s</text>

              <rect x="468" y="58" width="144" height="68" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="540" y="86" textAnchor="middle" fill="var(--text)" fontWeight="600">Hybrid Ranker</text>
              <text x="540" y="104" textAnchor="middle" fill="var(--text-body)" fontSize="9.5">SVD + CF</text>
              <text x="540" y="118" textAnchor="middle" fill="var(--text-muted)" fontSize="9">2.06 s / user</text>

              <rect x="646" y="58" width="138" height="68" rx="10" fill="var(--text)" stroke="var(--text)" strokeWidth="1.5" />
              <text x="715" y="84" textAnchor="middle" fill="var(--bg)" fontWeight="700">Ranking Eval</text>
              <text x="715" y="101" textAnchor="middle" fill="var(--bg)" fontSize="9.5">MAP@10 0.4407</text>
              <text x="715" y="116" textAnchor="middle" fill="var(--bg)" fontSize="9">NDCG@10 0.5817</text>
            </g>
            <g fill="none" stroke="var(--text-body)" strokeWidth="1.35" markerEnd="url(#rs-arrow)">
              <path d="M 182 82 C 206 82, 206 49, 232 49" />
              <path d="M 182 102 C 206 102, 206 135, 232 135" />
              <path d="M 420 49 C 444 49, 444 82, 466 82" />
              <path d="M 420 135 C 444 135, 444 102, 466 102" />
              <line x1="612" y1="92" x2="644" y2="92" />
            </g>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
