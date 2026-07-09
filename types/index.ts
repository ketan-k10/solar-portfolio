import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ *
 * Content types — every /data file is typed against these.
 * ------------------------------------------------------------------ */

export interface Profile {
  name: string;
  role: string;
  team: string;
  tagline: string;
  positioning: string;
  location?: string;
  email: string;
  resumeUrl: string;
  education: { institution: string; degree: string; period: string; detail: string };
  about: string[];
  coreStrengths: string[];
}

export interface Metric {
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  team?: string;
  period: string;
  location?: string;
  context?: string;
  bullets: string[];
  metrics?: Metric[];
  tech?: string[];
  variant?: "primary" | "secondary";
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live" | "demo" | "docs";
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  highlights: string[];
  tech: string[];
  metrics?: Metric[];
  links: ProjectLink[];
  /** Demo media shown on the project's left page (drop files in /public). */
  media?: { video?: string; poster?: string; image?: string };
  needsDetail?: boolean;
}

export interface CPPlatform {
  id: string;
  platform: string;
  title: string;
  rating: number;
  ratingLabel: string;
  distinction?: string;
  note?: string;
  href: string;
  color: string;
}

export interface Achievement {
  label: string;
  detail?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
  icon?: LucideIcon;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  handle?: string;
}

/* ------------------------------------------------------------------ *
 * World registry — the solar system's destinations.
 * Each section is a body orbiting the Sun. Add/remove/reorder a world
 * by editing data/worlds.ts; the system, HUD, and panels all follow.
 * ------------------------------------------------------------------ */

export type WorldKind = "sun" | "planet" | "ringed" | "belt" | "beacon";

export interface WorldDef {
  /** Matches the section id (e.g. "about", "experience"). */
  id: string;
  /** Nav / HUD label. */
  label: string;
  kind: WorldKind;
  /** Orbit radius in world units (0 for the Sun). */
  orbit: number;
  /** Body radius. */
  size: number;
  /** Theme color (hex) — drives body tint, orbit ring, HUD dot. */
  color: string;
  /** Starting angle on the orbit (radians). */
  angle: number;
  /** Orbital angular speed (rad/s). */
  speed: number;
  /** Axial spin speed (rad/s). */
  spin: number;
  /** Decorative Saturn-style ring. */
  hasRing?: boolean;
  /** Number of orbiting moons (e.g. projects). */
  moons?: number;
  /** One-line blurb shown on arrival. */
  blurb: string;
}
