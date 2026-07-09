import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { cpPlatforms, problemsSolved } from "@/data/competitive";
import { skillGroups } from "@/data/skills";
import { socials } from "@/data/socials";
import { worlds } from "@/data/worlds";

/**
 * The query-warp index: a text bag per world built from the real content, so
 * typing "kubernetes" ranks Experience first, "rag" ranks Projects, "leetcode"
 * ranks Competitive — a tiny homage to the retrieval systems I build.
 */
const bags: Record<string, string> = {
  about: [
    profile.name,
    profile.role,
    profile.team,
    profile.tagline,
    ...profile.about,
    ...profile.coreStrengths,
    profile.education.institution,
    profile.education.degree,
    "bio who i am education iiit pune",
  ]
    .join(" ")
    .toLowerCase(),

  experience: experience
    .flatMap((j) => [j.company, j.role, j.team ?? "", j.context ?? "", ...j.bullets, ...(j.tech ?? [])])
    .join(" ")
    .toLowerCase()
    .concat(" work internship job brivo amazon"),

  projects: projects
    .flatMap((p) => [p.title, p.tagline, ...p.highlights, ...p.tech])
    .join(" ")
    .toLowerCase()
    .concat(" project built side-project demo github"),

  competitive: cpPlatforms
    .flatMap((c) => [c.platform, c.title, c.distinction ?? "", c.note ?? ""])
    .join(" ")
    .toLowerCase()
    .concat(` ${problemsSolved.label} competitive programming cp rating contest dsa algorithms`),

  skills: skillGroups
    .flatMap((g) => [g.title, ...g.skills])
    .join(" ")
    .toLowerCase()
    .concat(" skills stack tools technologies"),

  contact: socials
    .map((s) => `${s.label} ${s.handle ?? ""}`)
    .join(" ")
    .toLowerCase()
    .concat(" contact email hire reach talk resume cv linkedin"),
};

export interface WorldMatch {
  id: string;
  label: string;
  color: string;
  score: number;
}

/** Rank worlds for a query — cheap keyword scoring with label boosts. */
export function queryWorlds(q: string): WorldMatch[] {
  const tokens = q.toLowerCase().split(/[^a-z0-9+#.]+/).filter((t) => t.length > 1);
  if (tokens.length === 0) return [];

  return worlds
    .map((w) => {
      const bag = bags[w.id] ?? "";
      let score = 0;
      for (const t of tokens) {
        if (w.label.toLowerCase().includes(t)) score += 4;
        if (bag.includes(t)) score += 2;
      }
      return { id: w.id, label: w.label, color: w.color, score };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score);
}
