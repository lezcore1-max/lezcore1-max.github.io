export function PhysicsRagDiagram({ compact = false }: { compact?: boolean }) {
  const beforeAfter = [
    { label: "Citation accuracy", before: 0, after: 94.4, beforeText: "0%", afterText: "94.4%" },
    { label: "Out-of-scope refusal", before: 60, after: 100, beforeText: "15/25", afterText: "25/25" },
    { label: "Retrieval strength", before: 50, after: 89, beforeText: "0.50", afterText: "0.89" },
  ];

  return (
    <div className="space-y-4">
      <div className="panel-nested p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span>Before vs. after RAG + 0.42 guard</span>
          <span>25-Q suite</span>
        </div>
        <div className="space-y-3">
          {beforeAfter.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="flex items-baseline justify-between text-xs">
                <span className="font-medium text-[var(--text)]">{m.label}</span>
                <span className="font-mono text-xs tabular-nums">
                  <span className="text-[var(--text-muted)]">{m.beforeText}</span>
                  <span className="mx-1.5 text-[var(--text-muted)]">→</span>
                  <span className="font-semibold text-[var(--text)]">{m.afterText}</span>
                </span>
              </div>
              <div
                className="relative h-3.5 w-full overflow-hidden rounded-sm border border-[var(--border)]"
                style={{ backgroundColor: "var(--bar-track)" }}
              >
                <div
                  className="h-full"
                  style={{ width: `${m.after}%`, backgroundColor: "var(--bar-fill)" }}
                />
                {m.before > 0 ? (
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 border-r-2 border-[var(--bg)]"
                    style={{
                      width: `${m.before}%`,
                      backgroundColor: "rgba(0,0,0,0.45)",
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, rgba(0,0,0,0.9), rgba(0,0,0,0.9) 2px, transparent 2px, transparent 5px)",
                    }}
                  />
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--border)] pt-2.5 font-mono text-[10.5px] text-[var(--text-muted)]">
          <span>Precision@5: <strong className="text-[var(--text)]">98.9%</strong></span>
          <span>Hallucination: <strong className="text-[var(--text)]">22.2%</strong></span>
          <span>Corpus: <strong className="text-[var(--text)]">10,020 chunks</strong></span>
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-4 font-mono text-[10px] text-[var(--text-muted)]">
          <span>▤ hatched: baseline</span>
          <span>■ solid: deployed RAG + guard</span>
        </div>
      </div>

      {!compact ? (
        <div className="panel-nested overflow-x-auto p-3">
          <svg
            viewBox="0 0 840 232"
            className="h-auto w-full min-w-[660px]"
            role="img"
            aria-label="Physics RAG Chatbot online query and offline ingestion architecture"
          >
            <title>Physics RAG Chatbot Architecture</title>
            <desc>
              Online queries pass sanitization and a 0.42 cosine domain guard, then BM25 + MMR ensemble retrieval, CrossEncoder reranking from 7 to 5 chunks, Groq llama-3.1-8b-instant generation, and citation parsing. Offline ingestion parses OpenStax PDFs and Feynman Lectures HTML into ChromaDB and BM25.
            </desc>
            <defs>
              <pattern id="pr-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text)" strokeOpacity="0.22" strokeWidth="1.2" />
              </pattern>
              <marker id="pr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-body)" />
              </marker>
            </defs>
            <g fontFamily="var(--font-mono)" fontSize="10">
              <text x="14" y="18" fill="var(--text)" fontSize="9.5" fontWeight="600">ONLINE QUERY PATH</text>

              <rect x="14" y="30" width="96" height="58" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="62" y="55" textAnchor="middle" fill="var(--text)" fontWeight="600">Query</text>
              <text x="62" y="71" textAnchor="middle" fill="var(--text-muted)" fontSize="9">≤500 chars</text>

              <rect x="134" y="30" width="128" height="58" rx="10" fill="url(#pr-hatch)" stroke="var(--border-strong)" strokeDasharray="4 3" />
              <text x="198" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">Domain Guard</text>
              <text x="198" y="70" textAnchor="middle" fill="var(--text-body)" fontSize="9">cos &lt; 0.42 → refuse</text>

              <rect x="286" y="30" width="136" height="58" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="354" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">MMR Ensemble</text>
              <text x="354" y="70" textAnchor="middle" fill="var(--text-muted)" fontSize="9">BM25 0.5 + Vec 0.5</text>

              <rect x="446" y="30" width="124" height="58" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="508" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">CrossEncoder</text>
              <text x="508" y="70" textAnchor="middle" fill="var(--text-body)" fontSize="9">rerank 7 → top 5</text>

              <rect x="594" y="30" width="122" height="58" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="655" y="54" textAnchor="middle" fill="var(--text)" fontWeight="600">Groq LLM</text>
              <text x="655" y="70" textAnchor="middle" fill="var(--text-muted)" fontSize="9">llama-3.1-8b · t=0</text>

              <rect x="738" y="30" width="88" height="58" rx="10" fill="var(--text)" stroke="var(--text)" strokeWidth="1.5" />
              <text x="782" y="54" textAnchor="middle" fill="var(--bg)" fontWeight="700">Cited UI</text>
              <text x="782" y="70" textAnchor="middle" fill="var(--bg)" fontSize="9">+ strength</text>

              <line x1="14" y1="118" x2="826" y2="118" stroke="var(--border)" strokeDasharray="4 4" />
              <text x="14" y="138" fill="var(--text-muted)" fontSize="9.5" fontWeight="600">OFFLINE INGESTION PIPELINE</text>

              <rect x="14" y="150" width="212" height="60" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="120" y="175" textAnchor="middle" fill="var(--text)" fontWeight="600">OpenStax 1–3 + Feynman I–III</text>
              <text x="120" y="192" textAnchor="middle" fill="var(--text-muted)" fontSize="9">PyMuPDF/pdfplumber · LaTeX HTML</text>

              <rect x="258" y="150" width="184" height="60" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="350" y="175" textAnchor="middle" fill="var(--text)" fontWeight="600">Filter &amp; Split</text>
              <text x="350" y="192" textAnchor="middle" fill="var(--text-muted)" fontSize="9">1400/300 &amp; 1200/250 chunks</text>

              <rect x="474" y="150" width="204" height="60" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <text x="576" y="175" textAnchor="middle" fill="var(--text)" fontWeight="600">all-mpnet-base-v2</text>
              <text x="576" y="192" textAnchor="middle" fill="var(--text-muted)" fontSize="9">ChromaDB + BM25 · 10,020 chunks</text>
            </g>

            <g fill="none" stroke="var(--text-body)" strokeWidth="1.35" markerEnd="url(#pr-arrow)">
              <line x1="110" y1="59" x2="132" y2="59" />
              <line x1="262" y1="59" x2="284" y2="59" />
              <line x1="422" y1="59" x2="444" y2="59" />
              <line x1="570" y1="59" x2="592" y2="59" />
              <line x1="716" y1="59" x2="736" y2="59" />
              <line x1="226" y1="180" x2="256" y2="180" />
              <line x1="442" y1="180" x2="472" y2="180" />
              <path d="M 576 150 L 576 108 L 354 108 L 354 90" />
            </g>
          </svg>
        </div>
      ) : null}
    </div>
  );
}
