import type { WorldDef } from "@/types";

/**
 * THE SOLAR SYSTEM REGISTRY — the single source of truth for the experience.
 * The Sun is "About" (the star at the center); every other section is a planet
 * on its own circular orbit. The 3D system, the warp HUD, and the content
 * panels all derive from this array.
 *
 * To add a world: push an entry (give it a fresh orbit radius + angle).
 * To reorder / retheme: edit the fields. Nothing else needs to change.
 *
 * Orbits use increasing radii so rings never overlap; angles are spread so the
 * planets don't line up; outer planets orbit slower (loosely Keplerian).
 */
export const worlds: WorldDef[] = [
  {
    id: "about",
    label: "About",
    kind: "sun",
    orbit: 0,
    size: 2.4,
    color: "#f6c987",
    angle: 0,
    speed: 0,
    spin: 0.06,
    blurb: "The star at the center — who I am and what I build.",
  },
  {
    id: "experience",
    label: "Experience",
    kind: "planet",
    orbit: 5.6,
    size: 0.95,
    color: "#8b7bff",
    angle: 0.5,
    speed: 0.03,
    spin: 0.35,
    hasRing: true,
    moons: 1,
    blurb: "Brivo — AI & Video Intelligence. Retrieval + reasoning at petabyte scale.",
  },
  {
    id: "projects",
    label: "Projects",
    kind: "planet",
    orbit: 8.8,
    size: 1.15,
    color: "#3ee0e6",
    angle: 2.1,
    speed: 0.022,
    spin: 0.3,
    moons: 3,
    blurb: "Three worlds I built — AgentRAG, Smart-Ride, Cloud Threat Detection.",
  },
  {
    id: "competitive",
    label: "Competitive",
    kind: "ringed",
    orbit: 12.2,
    size: 1.35,
    color: "#b06cff",
    angle: 3.7,
    speed: 0.018,
    spin: 0.25,
    hasRing: true,
    blurb: "Codeforces Expert · LeetCode Guardian · CodeChef 4★ · 1,500+ solved.",
  },
  {
    id: "skills",
    label: "Skills",
    kind: "belt",
    orbit: 15.8,
    size: 0.85,
    color: "#ff7a59",
    angle: 5.0,
    speed: 0.014,
    spin: 0.4,
    blurb: "A belt of tools — systems, AI, cloud, and languages.",
  },
  {
    id: "contact",
    label: "Contact",
    kind: "beacon",
    orbit: 19.5,
    size: 0.7,
    color: "#4fd6a8",
    angle: 0.9,
    speed: 0.012,
    spin: 0.5,
    blurb: "A beacon at the edge — let's talk.",
  },
];

export const worldById = (id: string) => worlds.find((w) => w.id === id);
export const worldIndex = (id: string) => worlds.findIndex((w) => w.id === id);

/** The Sun (About) is always index 0. */
export const SUN = worlds[0];
