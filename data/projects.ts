import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "agentrag",
    title: "AgentRAG",
    tagline:
      "A 3-tier agentic RAG system over a swappable enterprise corpus — hybrid retrieval, cross-encoder re-ranking, and a self-critiquing LangGraph agent, benchmarked with RAGAS.",
    highlights: [
      "Hybrid Elasticsearch retrieval — BM25 + dense-vector kNN fused via Reciprocal Rank Fusion, then re-ranked with a bge cross-encoder — lifting RAGAS context precision ~+17% over a vector-only baseline.",
      "A LangGraph agent (planner → ReAct-style retrieve/reflect loop → grounded, cited synthesizer) that decomposes multi-hop questions and self-critiques sufficiency, raising context recall 0.61 → 0.76 (+25%) while holding faithfulness > 0.94.",
      "A provider-agnostic Gemini fallback chain with per-provider circuit breakers, structured-output parsing, and a fail-gracefully out-of-scope guard.",
      "Corpus-agnostic by design (471 chunks) — swap to any domain via a manifest, no code changes.",
    ],
    tech: ["Python", "LangGraph", "Elasticsearch", "Gemini", "RAGAS", "Docker"],
    metrics: [
      { value: "+17%", label: "context precision" },
      { value: "0.61→0.76", label: "context recall" },
      { value: ">0.94", label: "faithfulness" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/ketan-k10/AgentRAG", kind: "github" }],
  },
  {
    id: "smart-ride",
    title: "Smart-Ride",
    tagline:
      "A voice-first, two-sided ride-hailing marketplace (MERN + Socket.io) with real-time matching and an AI voice-booking layer.",
    highlights: [
      "Full-stack rider + captain apps with real-time matching over Socket.io, JWT auth with token blacklisting, OTP-verified trips, dynamic fare estimation, and Google Maps route optimization.",
      "An AI voice-booking layer — speech parsed by Gemini into a constrained JSON schema ({pickup, destination, vehicle type}), then handed to deterministic booking logic (LLM for interpretation, code for action).",
      "A RESTful Node/Express/MongoDB backend with room-based Socket.io events and a global async error handler; deployed across Netlify, Render, and MongoDB Atlas.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Gemini", "Google Maps API", "JWT"],
    links: [
      { label: "GitHub", href: "https://github.com/ketan-k10/Smart-Ride", kind: "github" },
      { label: "Live demo", href: "https://smart-ride-ketan.netlify.app", kind: "live" },
    ],
  },
  {
    id: "cloud-threat-detection",
    title: "Cloud Threat Detection",
    tagline: "Machine-learning network intrusion detection deployed on AWS EC2.",
    needsDetail: true,
    highlights: ["ML-based intrusion detection pipeline running on AWS EC2."],
    tech: ["Python", "Machine Learning", "AWS EC2"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ketan-k10/cloud_threat_detection",
        kind: "github",
      },
    ],
  },
];
