export interface ApproachCard {
  index: string;
  title: string;
  description: string;
  evidence: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const ENGINEERING_APPROACH: ApproachCard[] = [
  {
    index: "01",
    title: "Evaluate before you ship",
    description:
      "Every pipeline ships alongside a versioned suite — golden trajectories, reviewed holdout sets, or retrieval benchmarks — wired to catch regressions before users do.",
    evidence: "Agent-Eval-Gate (36 cases, CI exit codes) · Physics RAG (25-Q suite)",
  },
  {
    index: "02",
    title: "Reproducible by default",
    description:
      "Leakage-guarded splits, hashed replay cassettes, idempotent ingestion IDs, and pinned Docker stacks make reruns deterministic instead of lucky.",
    evidence: "Ticket-to-JSON splits · StaleCassetteError invalidation keys",
  },
  {
    index: "03",
    title: "Measure cost and latency, not just accuracy",
    description:
      "Headline accuracy hides serving viability. Track p50/p95 latency, throughput under concurrency, $/1K requests, and ranking quality alongside RMSE or EM.",
    evidence: "vLLM 1.00 s p95 & 42× cheaper · Sparse CF min → 3.66 s",
  },
  {
    index: "04",
    title: "Know when to abstain",
    description:
      "Confident wrong answers break trust faster than refusals. Use explicit uncertainty states, domain guards, and retrieval-strength disclaimers to decline safely.",
    evidence: "VERDICT DST + SPRT abstention · Physics RAG 25/25 OOS refusal",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "C++"],
  },
  {
    category: "Frameworks",
    items: [
      "PyTorch",
      "Hugging Face Transformers",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "Streamlit",
      "Scikit-learn",
    ],
  },
  {
    category: "Data & ML Tools",
    items: [
      "NumPy",
      "Pandas",
      "SciPy",
      "FAISS",
      "ChromaDB",
      "SQL",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Jupyter Notebook"],
  },
  {
    category: "Core Concepts",
    items: [
      "RAG",
      "QLoRA",
      "LLM Evaluation",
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
    ],
  },
];
