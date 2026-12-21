export interface HeroMetric {
  id: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  displayOverride?: string;
  label: string;
  detail: string;
}

export interface EducationEntry {
  institution: string;
  program: string;
  location: string;
  year: string;
}

export interface ExtraRepo {
  name: string;
  title: string;
  repoUrl: string;
  liveUrl?: string;
  language: string;
  statusNote?: string;
  summary: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://lezcore1-max.github.io";

// Formspree endpoint: https://formspree.io/f/mrpkylza
export const FORMSPREE_FORM_ID: string = "mrpkylza";

// TODO: Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN (e.g., "vanshsharma.dev") in your hosting env
// to enable privacy-friendly Plausible analytics. Disabled by default.
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";

export const PROFILE = {
  name: "Vansh Sharma",
  shortMark: "VS",
  role: "ML Engineer · B.Tech, IIT Roorkee",
  location: "Jaipur, India",
  email: "vanshiitrk@gmail.com",
  phone: "+91 9119395097",
  phoneHref: "tel:+919119395097",
  headline: "ML engineer building evaluated, production-minded AI systems.",
  subline:
    "LLM agent evaluation, fine-tuning and serving, RAG, recommender systems. B.Tech at IIT Roorkee.",
  seoDescription:
    "Portfolio of Vansh Sharma — IIT Roorkee B.Tech student and ML engineer building deterministic LLM evaluation gates, distilled & served models, multi-agent verification pipelines, RAG systems, and recommenders.",
  githubUsername: "lezcore1-max",
  githubUrl: "https://github.com/lezcore1-max",
  leetcodeUsername: "P2rEewDcgV",
  leetcodeUrl: "https://leetcode.com/u/P2rEewDcgV/",
  // LinkedIn URL confirmed by user.
  linkedinUrl: "https://www.linkedin.com/in/vansh-sharma-b97aa2319/",
  // Exact PDF uploaded by user (copied verbatim to public/resume.pdf).
  resumePdfPath: "/resume.pdf",
  education: [
    {
      institution: "Indian Institute of Technology, Roorkee",
      program: "B.Tech",
      location: "Roorkee, India",
      year: "2028",
    },
    {
      institution: "Rahul MA Shikshan Sansthan Sr. Sec. School",
      program: "Intermediate (Class XII)",
      location: "Jaipur, India",
      year: "2023",
    },
    {
      institution: "St. Thomas School",
      program: "Matriculate (Class X)",
      location: "Jaipur, India",
      year: "2021",
    },
  ] satisfies EducationEntry[],
  heroMetrics: [
    {
      id: "exact-match",
      target: 92.0,
      decimals: 1,
      suffix: "%",
      label: "exact match, 100% schema valid",
      detail: "QLoRA Qwen2.5-1.5B (vLLM)",
    },
    {
      id: "eval-gate",
      target: 36,
      decimals: 0,
      suffix: "/36",
      label: "golden-case release gate",
      detail: "Agent-Eval-Gate CI suite",
    },
    {
      id: "rag-citations",
      target: 94.4,
      decimals: 1,
      suffix: "%",
      label: "RAG citation accuracy",
      detail: "Physics RAG (10,020 chunks)",
    },
    {
      id: "cost-reduction",
      target: 42,
      decimals: 0,
      suffix: "×",
      label: "lower inference cost vs teacher API",
      detail: "$0.020 vs $0.842 / 1K req",
    },
  ] satisfies HeroMetric[],
  moreOnGithub: [
    {
      name: "vectorforge",
      title: "VectorForge",
      repoUrl: "https://github.com/lezcore1-max/vectorforge",
      language: "Python",
      statusNote: "Day 1 bootstrap",
      summary:
        "Vector search engine built from scratch in Python + NumPy for the ACM Student Chapter IIT Roorkee competition — no external ANN or clustering libraries in the core engine.",
    },
    {
      name: "cpanai",
      title: "ControlPlane",
      repoUrl: "https://github.com/lezcore1-max/cpanai",
      liveUrl: "https://cpanai-production.up.railway.app/#console",
      language: "Python",
      summary:
        "Real-time enterprise AI risk inspection layer routing responses to PASS / FIX / HUMAN / BLOCK across responsibility, groundedness, and cost checks, with a 75-case benchmark suite.",
    },
    {
      name: "Gravitational-Wave-Noise-Filter",
      title: "LIGO Gravitational-Wave Denoising",
      repoUrl: "https://github.com/lezcore1-max/Gravitational-Wave-Noise-Filter",
      language: "PyTorch",
      summary:
        "1-D Convolutional U-Net with a Transformer bottleneck trained on real LIGO noise with synthetic BBH chirp injections and evaluated on held-out GWTC-3 events.",
    },
  ] satisfies ExtraRepo[],
} as const;
