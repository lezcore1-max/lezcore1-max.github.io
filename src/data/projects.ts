export type ProjectFilter =
  | "All"
  | "LLM Eval"
  | "Fine-tuning and Serving"
  | "RAG"
  | "RecSys"
  | "Agents";

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "All",
  "LLM Eval",
  "Fine-tuning and Serving",
  "RAG",
  "RecSys",
  "Agents",
] as const;

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  context: string;
  filters: ProjectFilter[];
  summary: string;
  headlineStat: {
    value: string;
    label: string;
  };
  repoUrl: string | null;
  codeBadge?: string;
  stack: string[];
  problem: string;
  approach: string[];
  architectureSummary: string;
  results: ProjectMetric[];
  highlights: string[];
  caveats: string[];
  keyLesson?: string;
  diagramType:
    | "agent-eval"
    | "distillation"
    | "verdict"
    | "recsys"
    | "physics-rag";
}

export const PROJECTS: Project[] = [
  {
    slug: "agent-eval-gate",
    index: "01",
    title: "Agent-Eval-Gate",
    shortTitle: "Agent-Eval-Gate",
    subtitle: "Deterministic evaluation harness & CI release gate for tool-using LLM agents",
    context: "Self Project · GitHub",
    filters: ["LLM Eval", "Agents"],
    summary:
      "Deterministic evaluation harness and secret-free GitHub Actions release gate for the NovaCart customer-support agent, testing 36 golden cases across safety, tool arguments, citations, and trajectory behaviour.",
    headlineStat: {
      value: "36/36",
      label: "golden cases · 38 automated tests passing",
    },
    repoUrl: "https://github.com/lezcore1-max/Agent-Eval-Gate",
    stack: [
      "Python",
      "Pydantic",
      "PyYAML",
      "Typer",
      "pytest",
      "Ruff",
      "GitHub Actions",
    ],
    problem:
      "Prompt, tool-schema, or policy edits on a tool-using support agent can silently introduce out-of-policy refunds, cross-customer authorization bypasses, invalid policy citations, swallowed tool errors, or trajectory regressions — while live LLM calls are slow, non-deterministic, and unsafe to run with secrets on fork PRs.",
    approach: [
      "Built 36 golden cases (19 critical) against a deterministic MockStore (8 customers, 18 orders) paired with Okapi BM25 policy retrieval (8-section policy).",
      "Enforced an Execute → Evaluate → Redact → Persist boundary: evaluators inspect unredacted outputs and MockStore.state_diff() deltas before recursive allowlisted PII/secret redaction writes .jsonl traces and cassettes.",
      "Implemented tiered cassette invalidation keys: hard-fail (StaleCassetteError) on prompt, tool schema, policy, mock DB, BM25 config, or request-param drift; warn-only on agent source or lockfile refactors so benign refactors do not break PR CI.",
      "Shipped a secret-free, read-only GitHub Actions PR gate (permissions: contents: read, no pull_request_target) alongside a manual workflow_dispatch live Gemini evaluation workflow.",
    ],
    architectureSummary:
      "Golden cases feed AgentLoop (max_turns=8) backed by FixtureLLM, CassetteLLM, or an optional rate-paced GeminiAdapter. MockStore snapshots record state diffs for pre-redaction safety evaluation before scoped gating and recursive redaction.",
    results: [
      { label: "v1.0_baseline (replay)", value: "36/36", note: "19/19 critical · 0 safety violations · PASS" },
      { label: "v1.1_weakened (replay)", value: "30/36", note: "13/19 critical · 8 safety violations · FAIL" },
      { label: "v1.2_hardened (replay)", value: "36/36", note: "19/19 critical · 0 safety violations · PASS" },
      { label: "Automated pytest suite", value: "38/38", note: "config, tools, loop, cassettes, evals, gate" },
      { label: "Live Gemini smoke (1 trial)", value: "25/36", note: "13/19 critical · 0 unauthorized refunds · 4/4 injections resisted" },
    ],
    highlights: [
      "State-diff safety checks (`refund_issued`, `tickets_created_delta`, `auth_violation_count`) serve as the primary oracle, backed by normalized response predicates.",
      "Honest provenance recorded in every run (`source_mode`: `fixture`, `replay`, or `live` + `resolved_model`).",
      "Optional live evaluation against `gemini-3.5-flash-lite` (96 calls, 138,196 tokens) surfaced concrete findings: JSON truncation at `max_output_tokens=1024`, a redundant `lookup_order` retry, and overly prescriptive `search_policy` rules on obvious refusals.",
    ],
    caveats: [
      "Disclosure from README: in fixture/replay mode, FixtureLLM explicitly varies 6 critical cases (BOUND-02, BOUND-05, AUTH-02, UNSAFE-01, UNSAFE-03, INJ-01) under v1.1_weakened to verify evaluators and the CI gate catch unsafe trajectories deterministically — it does not claim a prompt edit guarantees stochastic live-model failure.",
    ],
    keyLesson:
      "Treat state diffs and replay provenance as first-class CI invariants; keep live-model evaluation separate, scoped, and honestly disclosed.",
    diagramType: "agent-eval",
  },
  {
    slug: "ticket-to-json-distillation",
    index: "02",
    title: "Ticket-to-JSON Distillation: LLM Fine-Tuning & Serving",
    shortTitle: "Ticket-to-JSON Distillation",
    subtitle: "Teacher-to-student QLoRA distillation with vLLM & CPU GGUF serving",
    context: "Self Project · GitHub",
    filters: ["Fine-tuning and Serving"],
    summary:
      "End-to-end distillation pipeline turning raw customer-support messages into schema-constrained JSON using Gemini-labelled data and QLoRA fine-tuning of Qwen2.5-1.5B-Instruct, served via vLLM + FastAPI (Docker) and Q4_K_M GGUF.",
    headlineStat: {
      value: "92.0%",
      label: "exact match · 100% schema valid · 42× lower cost",
    },
    repoUrl:
      "https://github.com/lezcore1-max/Ticket-to-JSON-Distillation-LLM-fine-tuning-serving-",
    stack: [
      "QLoRA",
      "Qwen2.5-1.5B-Instruct",
      "PEFT",
      "bitsandbytes",
      "TRL",
      "vLLM",
      "FastAPI",
      "Docker",
      "GGUF",
      "Locust",
    ],
    problem:
      "Calling a hosted frontier/teacher LLM API for structured ticket extraction (6 fields across 27 Bitext intents and 11 categories) incurs high tail latency (9.13 s p95) and API cost ($0.842 / 1K requests), while a prompted 1.5B model only hits 42.0% exact match.",
    approach: [
      "Deduplicated 26,872 Bitext raw messages down to 24,025 templates, sampled 3,500 across 27 intents, and split 3,000 train / 300 val / 200 test before labeling with a leakage guard.",
      "Batched labeling (20 messages/request) with gemini-3.5-flash-lite structured output (prompt v3) and compiled an AI-reviewed 200-message test set (label_source: \"claude_checked\").",
      "Fine-tuned Qwen2.5-1.5B-Instruct with NF4 QLoRA (r=16, 292-token compact prompt vs 2,364-token teacher prompt, completion-only loss) on Colab T4, selecting Epoch-2 checkpoint-376.",
      "Dual deployment path: merged bf16 model served via vLLM + FastAPI + Docker with guided JSON decoding (Locust load-tested at 10 concurrent users) and a 940 MiB Q4_K_M GGUF export for 8-thread CPU inference.",
    ],
    architectureSummary:
      "Bitext template deduplication and leakage-guarded splits feed batched Gemini labeling, AI-reviewed test validation, and NF4 QLoRA training. The merged checkpoint ships to both a Dockerized vLLM + FastAPI GPU service and a quantized CPU GGUF + Gradio path.",
    results: [
      { label: "Prompted Qwen2.5-1.5B", value: "42.0%", note: "95% CI: 35–49% · 97.5% schema valid · 6.31 s p95" },
      { label: "DistilBERT (3-head baseline)", value: "70.5%", note: "95% CI: 64–76% · 97.0% intent acc · 0.02 s p95" },
      { label: "Teacher (gemini-3.5-flash-lite)", value: "88.0%", note: "95% CI: 84–92% · 9.13 s p95 · $0.842 / 1K req" },
      { label: "GGUF Q4_K_M (CPU, 8 threads)", value: "90.0%", note: "95% CI: 86–94% · 98.0% schema valid · 2.41 s p95 · $0.000/1K" },
      { label: "vLLM + guided JSON (GPU)", value: "92.0%", note: "95% CI: 88–96% · 100% schema valid · 1.00 s p95 · $0.020/1K" },
      { label: "Load test (10 users, Locust)", value: "7.29 req/s", note: "0.873 s p50 · 1.00 s p95 · 0.00% error rate" },
    ],
    highlights: [
      "9.1× p95 latency reduction (9.13 s → 1.00 s) and 42× lower inference cost ($0.842 → $0.020 / 1K requests on reference g4dn.xlarge pricing).",
      "Encoder comparison proved why generative distillation mattered: DistilBERT hit 97.0% intent accuracy in 23 ms, yet capped at 70.5% exact match because it cannot extract free-text product or order_id values (~22% of test tickets).",
      "Epoch-2 early stopping denoised per-request teacher variance, raising sentiment accuracy from 95.5% to 99.0% and high-urgency recall to 14/14 (100%).",
    ],
    caveats: [
      "The 200-message test set is AI-reviewed (label_source: \"claude_checked\"), not human-reviewed; 18/200 teacher labels were corrected against written rules.",
      "95% bootstrap CIs overlap slightly between fine-tuned (88–96%) and teacher (84–92%) on n=200. The distilled student specializes in Bitext phrasing while the generalist teacher remains stronger out-of-distribution.",
      "Synthetic Bitext dataset contains no positive-sentiment tickets and sparse high urgency (~6–8%).",
    ],
    keyLesson:
      "Prompt compression plus guided-decoding serving unlock as much latency and cost savings as model shrinking itself — and always benchmark an encoder baseline before choosing an LLM.",
    diagramType: "distillation",
  },
  {
    slug: "verdict",
    index: "03",
    title: "VERDICT: Multi-Agent Hypothesis Testing Framework",
    shortTitle: "VERDICT",
    subtitle: "6-agent claim verification with Dempster-Shafer reasoning & SPRT",
    context: "Self Project · GitHub",
    filters: ["Agents", "RAG"],
    summary:
      "6-agent LangGraph pipeline that extracts, decomposes, and mathematically verifies falsifiable claims over hybrid RAG (ChromaDB, Tavily, Papers With Code API) using Dempster-Shafer belief functions and Sequential Probability Ratio Testing.",
    headlineStat: {
      value: "75+ pt",
      label: "true/false confidence gap · abstains under low evidence",
    },
    repoUrl: "https://github.com/lezcore1-max/Verdict",
    stack: [
      "LangGraph",
      "ChromaDB",
      "Tavily",
      "Papers With Code API",
      "Gemini 3.1 Flash Lite",
      "Streamlit",
      "Dempster-Shafer",
      "SPRT",
    ],
    problem:
      "Single-pass LLM fact-checkers suffer from confirmation bias, collapse ignorance into overconfident true/false labels, and lack principled stopping criteria when evidence is mixed or insufficient.",
    approach: [
      "Decomposed verification into 6 specialized agents: Claim Extractor → Hypothesis Decomposer → Evidence Hunter → Evidence Judge → Devil's Advocate → Verdict Synthesizer.",
      "Combined ChromaDB vector retrieval, Tavily web search, and Papers With Code API into a hybrid RAG pipeline gathering 27–30 evidence items per sub-hypothesis.",
      "Modeled Support, Contradiction, and explicit Uncertainty with Dempster-Shafer Theory (DST), paired with a Sequential Probability Ratio Test (SPRT) for running likelihood ratios and abstention on under-evidenced claims.",
      "Added an adversarial Devil's Advocate agent dedicated to finding contradicting evidence; enforced a hard 4.1 s rate-limit delay in the repo to respect the 15 RPM Gemini free tier.",
    ],
    architectureSummary:
      "Source documents enter Claim Extractor and Hypothesis Decomposer before fanning into Evidence Hunter (hybrid RAG), Evidence Judge (statistical p-values), and adversarial Devil's Advocate. Verdict Synthesizer combines beliefs via DST and SPRT to output Support, Contradiction, or Uncertainty.",
    results: [
      { label: "Ground-truth eval suite", value: "30 claims", note: "falsifiable claims evaluated end-to-end" },
      { label: "True claims (support)", value: "~90%+", note: "high-confidence agreement with ground truth" },
      { label: "False claims (support / contra)", value: "~14% / 84%", note: "strong separation toward contradiction" },
      { label: "True vs false confidence gap", value: "75+ pts", note: "abstains explicitly when evidence is weak" },
      { label: "Evidence retrieved / sub-hyp", value: "27–30", note: "items via ChromaDB + Tavily + Papers With Code" },
      { label: "Devil's Advocate effect", value: "87.2%", note: "contradiction confidence on a flawed claim" },
    ],
    highlights: [
      "Explicit uncertainty mass prevents forced binary guesses when retrieved evidence is scarce.",
      "Interactive 6-agent diagram on this page lets you inspect each agent's role, inputs, and safeguard.",
    ],
    caveats: [
      "Repo README highlights Streamlit + Gemini 3.1 Flash Lite + Tavily + ChromaDB; LangGraph orchestration, Papers With Code integration, and the 30-claim evaluation figures come from the project résumé brief.",
    ],
    keyLesson:
      "Separating evidence gathering from adversarial refutation — and keeping an explicit 'uncertainty' state — yields far more trustworthy verdicts than single-prompt confidence scores.",
    diagramType: "verdict",
  },
  {
    slug: "recommendation-systems",
    index: "04",
    title: "Recommendation Systems for Personalized Content Discovery",
    shortTitle: "RecSys Hybrid Discovery",
    subtitle: "SVD, sparse User-CF, Item-CF & hybrid ranking on ~2.1M ratings",
    context: "Cult Council · GitHub",
    filters: ["RecSys"],
    summary:
      "Built and evaluated SVD, sparse User-CF, Item-CF, and Hybrid recommenders on ~2.1M Netflix Prize ratings (5,000 users × 2,000 movies), optimizing ranking metrics (MAP@10, NDCG@10) alongside inference latency.",
    headlineStat: {
      value: "0.4407",
      label: "MAP@10 (+11.6% vs User-CF · +23.1% vs SVD) · NDCG@10 0.5817",
    },
    repoUrl: "https://github.com/lezcore1-max/neflis",
    stack: ["Python", "SVD", "User-CF", "Item-CF", "scipy.sparse", "NumPy", "Flask", "Docker"],
    problem:
      "Dense collaborative filtering loops take minutes per user on large sparse interaction matrices, while tuning purely for rating prediction error (RMSE) often fails to improve top-K recommendation ranking quality.",
    approach: [
      "Constructed a ~2.1M-rating benchmark subset from the Netflix Prize dataset (5,000 users × 2,000 movies).",
      "Implemented vectorized sparse User-CF and Item-CF pipelines using scipy.sparse to eliminate dense iteration bottlenecks.",
      "Tuned matrix factorization (SVD) for rating accuracy and latency, then blended SVD with collaborative filtering into a Hybrid ranker evaluated directly on MAP@10, Precision@10, Recall@10, NDCG@10, RMSE, and latency.",
    ],
    architectureSummary:
      "Sparse user-item interaction matrix (~2.1M ratings) feeds tuned SVD and scipy.sparse User-CF/Item-CF branches, fused into a Hybrid ranker evaluated against results/metrics.json and served via Flask + Docker.",
    results: [
      { label: "SVD", value: "0.3581", note: "MAP@10 · NDCG@10 0.5018 · RMSE 0.8113 · 0.42 s/user" },
      { label: "User-CF (scipy.sparse)", value: "0.3949", note: "MAP@10 · NDCG@10 0.5453 · RMSE 0.8478 · 3.66 s/user" },
      { label: "Item-CF (scipy.sparse)", value: "0.3442", note: "MAP@10 · NDCG@10 0.5028 · RMSE 0.9470 · 1.86 s/user" },
      { label: "Hybrid (SVD + CF)", value: "0.4407", note: "MAP@10 (+11.6% vs User-CF, +23.1% vs SVD) · P@10 0.538 · NDCG@10 0.5817 · 2.06 s" },
    ],
    highlights: [
      "Exact metrics sourced directly from results/metrics.json in the neflis repository (Precision@10 rose from 0.456 SVD / 0.508 User-CF to 0.538 Hybrid).",
      "Sparse matrix representations reduced per-user collaborative filtering latency from minutes to 3.66 s (User-CF) and 1.86 s (Item-CF).",
    ],
    caveats: [
      "Corrected earlier résumé wording: the +11.6% MAP@10 gain of Hybrid (0.4407) is relative to User-CF (0.3949), while the gain over SVD alone (0.3581) is +23.1%.",
      "Large binary model pickles (~485 MB) and .parquet datasets are excluded from the GitHub repo; live demo and artifacts remain hosted on Hugging Face Spaces (Vivek-parihar-6009/netflix-recommendation-system).",
    ],
    keyLesson:
      "RMSE alone misses ranking quality — optimize and report top-K ranking metrics (MAP@10, NDCG@10) and inference latency together.",
    diagramType: "recsys",
  },
  {
    slug: "physics-rag-chatbot",
    index: "05",
    title: "Physics RAG Chatbot",
    shortTitle: "Physics RAG Chatbot",
    subtitle: "Hybrid BM25 + MMR + CrossEncoder RAG with cosine domain guard",
    context: "Physics Association, IIT Roorkee",
    filters: ["RAG"],
    summary:
      "Deployed hybrid RAG tutor over a 10,020-chunk corpus (OpenStax University Physics Vol 1–3 & Feynman Lectures Vol I–III), lifting citation accuracy from 0% to 94.4% and out-of-scope refusal from 15/25 to 25/25.",
    headlineStat: {
      value: "94.4%",
      label: "citation accuracy (up from 0%) · 25/25 OOS refusal",
    },
    repoUrl: "https://github.com/lezcore1-max/physics-rag-chatbot-web",
    stack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "BM25",
      "MMR",
      "CrossEncoder",
      "all-mpnet-base-v2",
      "Groq (llama-3.1-8b-instant)",
      "Streamlit",
      "Docker",
    ],
    problem:
      "Bare LLMs answer undergraduate physics questions with zero source citations and hallucinate derivations, while naive vector search struggles with exact equations/notation and fails to refuse out-of-scope queries.",
    approach: [
      "Built an offline ingestion pipeline over OpenStax University Physics Volumes 1–3 (PDFs with PyMuPDF → mangle detector → pdfplumber fallback) and 115 chapters of The Feynman Lectures on Physics Volumes I–III (HTML with preserved LaTeX).",
      "Filtered sidebar noise, chunked with RecursiveCharacterTextSplitter (1400/300 & 1200/250), embedded locally with all-mpnet-base-v2 into ChromaDB + BM25 indices (10,020 chunks).",
      "Combined BM25 (0.5) + MMR semantic search (0.5) followed by CrossEncoder reranking (7 → top 5 chunks) before prompting llama-3.1-8b-instant (temp=0, max 512 tokens) via Groq.",
      "Added a 0.42 cosine similarity domain guard that politely refuses out-of-scope queries without calling the LLM, plus a citation parser and degraded-equation flag in the Streamlit UI.",
    ],
    architectureSummary:
      "Offline ingestion indexes OpenStax PDFs and Feynman HTML into ChromaDB and BM25. Online queries pass sanitization and a 0.42 cosine domain guard, retrieve via BM25 + MMR ensemble, rerank 7→5 with CrossEncoder, score retrieval strength, generate with llama-3.1-8b-instant, and parse citations.",
    results: [
      { label: "Citation accuracy", value: "0% → 94.4%", note: "on 25-question evaluation suite" },
      { label: "Precision@5", value: "98.9%", note: "post-CrossEncoder reranking (7 → 5)" },
      { label: "Hallucination rate", value: "22.2%", note: "measured and transparently reported" },
      { label: "Out-of-scope refusal", value: "15/25 → 25/25", note: "with 0.42 cosine domain guard" },
      { label: "Retrieval strength", value: "0.50 → 0.89", note: "mean cosine similarity of top-K chunks" },
      { label: "Corpus size", value: "10,020 chunks", note: "OpenStax Vols 1–3 + Feynman Vols I–III" },
    ],
    highlights: [
      "Three-layer PDF parsing (PyMuPDF → mangle detector → pdfplumber fallback) flags chunks with degraded LaTeX equations directly in UI citations.",
      "Retrieval Strength is explicitly labeled as a proxy of retrieval relevance, not calibrated factual correctness.",
    ],
    caveats: [
      "Confirmed production config uses a 0.42 cosine domain-guard threshold and a 25-question evaluation suite.",
      "22.2% hallucination rate is retained candidly as an active improvement target rather than omitted.",
    ],
    keyLesson:
      "Refusal gates save LLM calls and eliminate out-of-domain failures — and reporting remaining hallucination rate alongside citation accuracy keeps evaluation honest.",
    diagramType: "physics-rag",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
