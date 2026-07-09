import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "brivo",
    company: "Brivo",
    role: "Software Engineer Intern",
    team: "AI & Video Intelligence",
    period: "Jan 2026 – Present",
    context:
      "Cloud Video Surveillance · EVS (Enhanced Video Search) · PoI (cross-camera Person of Interest tracking)",
    variant: "primary",
    metrics: [
      { value: "10×", label: "image-fetch latency" },
      { value: "sub-second", label: "kNN retrieval" },
      { value: ">40%", label: "duplicate-cluster reduction" },
      { value: "20+", label: "production contributions" },
    ],
    bullets: [
      "Authored the HLD + LLD for a Gemini multimodal LLM re-ranker that reorders the top-50 kNN candidates via visual reasoning; engineered an in-cluster parallel image-fetch pipeline (50 goroutines, Kubernetes-internal dispatcher) that cut per-image latency ~10× (200–500 ms → 10–50 ms).",
      "Designed queryguard — a shared Go library for spell-correction, safety guardrails, query decomposition, and Redis-backed SHA-256 caching with session context — eliminating duplicated logic across two flagship products (EVS & EEVA).",
      "Migrated EVS & PoI Elasticsearch retrieval from script_score to native kNN (HNSW) for sub-second base retrieval, and added bad-crop filtering to eliminate index pollution across both embedding pipelines.",
      "Led the PoI signature dimensionality upgrade 512-D → 1280-D targeting >40% duplicate-cluster reduction; instrumented 5+ custom Prometheus collectors and shipped Grafana dashboards (P50/P95/P99) for the EVS & PoI pipelines.",
      "Shipped 20+ production contributions across Go, Python, Elasticsearch, Redis, and Kubernetes; authored 3 design documents (1 HLD + 2 LLDs) in active engineering use at petabyte scale.",
    ],
    tech: ["Go", "Python", "Elasticsearch", "Redis", "Kubernetes", "Gemini", "Prometheus", "Grafana"],
  },
  {
    id: "amazon-mlss",
    company: "Amazon ML Summer School 2025",
    role: "Participant",
    period: "August 2025",
    location: "Remote · Nationwide competitive selection",
    variant: "secondary",
    bullets: [
      "Selected as one of ~3,000 participants nationally; completed 8 intensive modules — Supervised/Unsupervised Learning, ANNs & Deep Neural Networks, Generative AI & LLMs (transformers, attention, embeddings), Sequential Learning, Causal Inference, and Reinforcement Learning.",
      "Reinforced core foundations: probabilistic modeling, dimensionality reduction, model evaluation, and gradient-based optimization.",
    ],
    tech: ["Deep Learning", "LLMs", "Reinforcement Learning", "Causal Inference"],
  },
];
