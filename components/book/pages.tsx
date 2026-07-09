"use client";

/**
 * THE BOOK REGISTRY — maps each world id to its log spreads (left/right page
 * pairs). All copy comes from /data; edit content there, not here. Add a world
 * to data/worlds.ts + a spreads entry here and the book just works.
 */
import type { ReactNode } from "react";
import { ExternalLink, FileText, Github } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { cpPlatforms, problemsSolved, achievements } from "@/data/competitive";
import { skillGroups } from "@/data/skills";
import { socials } from "@/data/socials";
import { worldById } from "@/data/worlds";
import { ChipRow, MetricGrid, PhotoSlot, MediaSlot } from "@/components/book/bits";

export interface BookSpread {
  /** Short label shown in the flip indicator (e.g. project name). */
  label?: string;
  left: ReactNode;
  right: ReactNode;
}

/* ---------- shared page fragments ---------- */

function H({ children, color }: { children: ReactNode; color: string }) {
  return (
    <h3 className="font-display text-2xl font-semibold leading-tight sm:text-[1.65rem]" style={{ color }}>
      {children}
    </h3>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 font-mono text-[13px] text-ink-muted">{children}</p>;
}

/** Body copy — sized and tinted for clear reading on the dark page. */
function Body({ children }: { children: ReactNode }) {
  return <div className="mt-3.5 space-y-3 text-[15px] leading-relaxed text-[#c9cce0]">{children}</div>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-relaxed text-[#c9cce0]">
      {items.map((b, i) => (
        <li key={i} className="flex gap-2.5">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- world colors ---------- */
const c = (id: string) => worldById(id)?.color ?? "#8b7bff";

/* ---------- ABOUT (the Sun) ---------- */

const aboutSpreads: BookSpread[] = [
  {
    label: "Identity",
    left: (
      <>
        <PhotoSlot src="/photo-about.jpg" alt={`${profile.name} — portrait`} />
        <H color={c("about")}>{profile.name}</H>
        <Sub>
          {profile.role} · {profile.team}
        </Sub>
      </>
    ),
    right: (
      <>
        <H color={c("about")}>About</H>
        <Body>
          {profile.about.slice(0, 2).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Body>
      </>
    ),
  },
  {
    label: "Foundations",
    left: (
      <>
        <H color={c("about")}>The habit underneath</H>
        <Body>
          <p>{profile.about[2]}</p>
          <p className="font-medium text-ink">{profile.tagline}</p>
        </Body>
      </>
    ),
    right: (
      <>
        <H color={c("about")}>Core strengths</H>
        <div className="mt-3">
          <ChipRow items={profile.coreStrengths} color={c("about")} />
        </div>
        <Sub>Education</Sub>
        <Body>
          <p>
            {profile.education.degree}
            <br />
            {profile.education.institution}
            <br />
            {profile.education.period} · {profile.education.detail}
          </p>
        </Body>
      </>
    ),
  },
];

/* ---------- EXPERIENCE ---------- */

const experienceSpreads: BookSpread[] = experience.map((job) => ({
  label: job.company,
  left: (
    <>
      <H color={c("experience")}>{job.company}</H>
      <Sub>
        {job.role}
        {job.team ? ` · ${job.team}` : ""} · {job.period}
      </Sub>
      {job.context && <Body><p>{job.context}</p></Body>}
      {job.metrics && (
        <div className="mt-4">
          <MetricGrid metrics={job.metrics} color={c("experience")} />
        </div>
      )}
    </>
  ),
  right: (
    <>
      <H color={c("experience")}>What I shipped</H>
      <Bullets items={job.bullets} />
      {job.tech && (
        <div className="mt-4">
          <ChipRow items={job.tech} color={c("experience")} />
        </div>
      )}
    </>
  ),
}));

/* ---------- PROJECTS (one spread per project — flip through) ---------- */

const projectSpreads: BookSpread[] = projects.map((p) => ({
  label: p.title,
  left: (
    <>
      <MediaSlot
        video={p.media?.video}
        poster={p.media?.poster}
        image={p.media?.image}
        alt={`${p.title} demo`}
      />
      <H color={c("projects")}>{p.title}</H>
      <Body>
        <p>{p.tagline}</p>
      </Body>
      {p.metrics && (
        <div className="mt-3">
          <MetricGrid metrics={p.metrics} color={c("projects")} />
        </div>
      )}
    </>
  ),
  right: (
    <>
      <H color={c("projects")}>Inside the build</H>
      <Bullets items={p.highlights} />
      <div className="mt-4">
        <ChipRow items={p.tech} color={c("projects")} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-4 py-2 font-mono text-[13px] text-ink transition-colors hover:border-cyan/60"
          >
            {l.kind === "github" ? <Github size={14} /> : <ExternalLink size={14} />}
            {l.label}
          </a>
        ))}
      </div>
    </>
  ),
}));

/* ---------- COMPETITIVE ---------- */

const competitiveSpreads: BookSpread[] = [
  {
    label: "Ratings",
    left: (
      <>
        <H color={c("competitive")}>Competitive record</H>
        <div className="mt-4 rounded-xl border border-line bg-white/[0.03] px-4 py-5 text-center">
          <div className="font-mono text-4xl font-bold" style={{ color: c("competitive") }}>
            {problemsSolved.count}
          </div>
          <div className="mt-1.5 text-[13px] leading-snug text-ink-muted">{problemsSolved.label}</div>
        </div>
        {achievements.map((a) => (
          <Body key={a.label}>
            <p>
              <span className="font-medium text-ink">{a.label}</span>
              {a.detail ? ` — ${a.detail}` : ""}
            </p>
          </Body>
        ))}
      </>
    ),
    right: (
      <>
        <H color={c("competitive")}>Platforms</H>
        <div className="mt-3 space-y-3">
          {cpPlatforms.map((cp) => (
            <a
              key={cp.id}
              href={cp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-line-strong"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-semibold text-ink">{cp.platform}</span>
                <span className="font-mono text-2xl font-bold" style={{ color: cp.color }}>
                  {cp.rating}
                </span>
              </div>
              <div className="mt-1 text-[13px] leading-snug text-[#b9bcd4]">
                {cp.title}
                {cp.distinction ? ` · ${cp.distinction}` : ""}
                {cp.note ? ` · ${cp.note}` : ""}
              </div>
            </a>
          ))}
        </div>
      </>
    ),
  },
];

/* ---------- SKILLS (two spreads: systems/AI, cloud/languages) ---------- */

function skillPage(groupId: string): ReactNode {
  const g = skillGroups.find((x) => x.id === groupId);
  if (!g) return null;
  return (
    <>
      <H color={c("skills")}>{g.title}</H>
      <div className="mt-3">
        <ChipRow items={g.skills} color={c("skills")} />
      </div>
    </>
  );
}

const skillsSpreads: BookSpread[] = [
  { label: "Systems · AI", left: skillPage("systems"), right: skillPage("ai") },
  { label: "Cloud · Languages", left: skillPage("cloud"), right: skillPage("languages") },
];

/* ---------- CONTACT ---------- */

const contactSpreads: BookSpread[] = [
  {
    label: "Contact",
    left: (
      <>
        <PhotoSlot src="/photo-cool.jpg" alt={`${profile.name}`} />
        <H color={c("contact")}>{profile.name}</H>
        <Sub>{profile.positioning} · {profile.location}</Sub>
      </>
    ),
    right: (
      <>
        <H color={c("contact")}>Let&apos;s talk</H>
        <Body>
          <p>Open to SDE and Applied-AI roles. The fastest orbit is email.</p>
        </Body>
        <a
          href={`mailto:${profile.email}`}
          className="mt-4 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-[15px] font-semibold text-void transition-opacity hover:opacity-90"
          style={{ background: c("contact") }}
        >
          {profile.email}
        </a>
        <div className="mt-4 space-y-2">
          {socials
            .filter((s) => s.id !== "email")
            .map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-white/[0.03] px-3.5 py-2.5 text-[14px] text-[#c9cce0] transition-colors hover:border-line-strong hover:text-ink"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon size={15} /> {s.label}
                  </span>
                  <span className="font-mono text-[12px] text-ink-muted">{s.handle}</span>
                </a>
              );
            })}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-line bg-white/[0.03] px-3.5 py-2.5 text-[14px] text-[#c9cce0] transition-colors hover:border-line-strong hover:text-ink"
          >
            <FileText size={15} /> Résumé (PDF)
          </a>
        </div>
      </>
    ),
  },
];

/* ---------- registry ---------- */

export const bookRegistry: Record<string, BookSpread[]> = {
  about: aboutSpreads,
  experience: experienceSpreads,
  projects: projectSpreads,
  competitive: competitiveSpreads,
  skills: skillsSpreads,
  contact: contactSpreads,
};
