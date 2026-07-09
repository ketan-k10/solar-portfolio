import { Boxes, Cloud, Cpu, Code2 } from "lucide-react";
import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "systems",
    title: "Systems & Backend",
    icon: Boxes,
    skills: [
      "Distributed Systems",
      "System Design",
      "Microservices",
      "Event-Driven Architecture",
      "gRPC",
      "REST APIs",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
      "Socket.io",
    ],
  },
  {
    id: "ai",
    title: "AI / ML",
    icon: Cpu,
    skills: [
      "LLMs (Gemini · Claude · OpenAI)",
      "RAG",
      "Agentic Systems (LangGraph)",
      "Vector Search (kNN / HNSW)",
      "CLIP Embeddings",
      "Prompt Engineering",
      "RAGAS",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "NumPy · Pandas",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infra",
    icon: Cloud,
    skills: [
      "Kubernetes",
      "Docker",
      "Elasticsearch 8.x",
      "Redis",
      "Prometheus",
      "Grafana",
      "AWS EC2",
      "CI/CD",
      "Git",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    icon: Code2,
    skills: ["Go", "Python", "C++", "JavaScript", "SQL", "Bash", "HTML/CSS"],
  },
];
