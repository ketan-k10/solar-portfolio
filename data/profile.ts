import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Ketan Joshi",
  role: "Software Engineer Intern",
  team: "Brivo · AI & Video Intelligence",
  tagline: "I build systems where backend engineering meets applied AI.",
  positioning: "Backend + Applied AI",
  location: "India",
  email: "professional.ketankj@gmail.com",
  resumeUrl: "/Ketan_Joshi_Resume.pdf",

  education: {
    institution: "Indian Institute of Information Technology, Pune",
    degree: "B.Tech, Computer Science and Engineering",
    period: "2022 – 2026",
    detail: "CGPA 7.57 / 10",
  },

  about: [
    "I'm a backend and applied-AI engineer at Brivo, on the AI & Video Intelligence team — building the retrieval and reasoning layer behind cloud video surveillance at petabyte scale (Enhanced Video Search and cross-camera Person-of-Interest tracking).",
    "My work lives at the seam between distributed systems and machine learning: native kNN/HNSW retrieval in Elasticsearch, Go services that fan out across a Kubernetes cluster, multimodal LLM re-rankers, and shared libraries that kill duplicated logic across products. My guiding pattern — LLMs for interpretation, deterministic code for action.",
    "Underneath it all is a competitive-programming habit: 1,500+ problems solved, Codeforces Expert, LeetCode Guardian. I care about fast, correct, observable systems — and code a teammate can actually read.",
  ],

  coreStrengths: [
    "Distributed systems & retrieval",
    "Applied LLMs / RAG",
    "System design",
    "Go + Python at scale",
    "Observability",
  ],
};
