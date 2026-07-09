import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { cpPlatforms, problemsSolved } from "@/data/competitive";
import { skillGroups } from "@/data/skills";
import { socials } from "@/data/socials";

/**
 * A clean, static, single-page summary. It is the real content for crawlers,
 * no-JS visitors, no-WebGL browsers, and anyone who prefers reduced motion —
 * so the portfolio never fails to communicate. Hidden once the 3D experience
 * mounts (see globals.css `.webgl-active`).
 */
export function FallbackSite() {
  return (
    <div className="fallback-site min-h-screen bg-void text-ink">
      <div className="container-page py-16 sm:py-24">
        {/* Header */}
        <header className="border-b border-line pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-iris">
            {profile.role} · {profile.team}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tightest sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">{profile.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                className="text-iris underline-offset-4 hover:underline"
                target={s.id === "email" ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              className="text-iris underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>
          </div>
        </header>

        {/* About */}
        <section className="border-b border-line py-10">
          <h2 className="font-display text-2xl font-semibold">About</h2>
          <div className="mt-4 flex flex-col gap-3 text-ink-muted">
            {profile.about.map((p, i) => (
              <p key={i} className="max-w-3xl leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            {profile.education.degree}, {profile.education.institution} · {profile.education.period} ·{" "}
            {profile.education.detail}
          </p>
        </section>

        {/* Experience */}
        <section className="border-b border-line py-10">
          <h2 className="font-display text-2xl font-semibold">Experience</h2>
          <div className="mt-6 flex flex-col gap-8">
            {experience.map((job) => (
              <div key={job.id}>
                <h3 className="text-lg font-semibold">
                  {job.role} · {job.company}
                </h3>
                <p className="text-sm text-ink-faint">
                  {[job.team, job.period, job.location].filter(Boolean).join(" · ")}
                </p>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-ink-muted">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="border-b border-line py-10">
          <h2 className="font-display text-2xl font-semibold">Projects</h2>
          <div className="mt-6 flex flex-col gap-8">
            {projects.map((p) => (
              <div key={p.id}>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 max-w-3xl text-ink-muted">{p.tagline}</p>
                <p className="mt-2 font-mono text-xs text-ink-faint">{p.tech.join(" · ")}</p>
                <div className="mt-2 flex gap-4 text-sm">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="text-iris underline-offset-4 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Competitive programming */}
        <section className="border-b border-line py-10">
          <h2 className="font-display text-2xl font-semibold">Competitive Programming</h2>
          <p className="mt-2 text-ink-muted">
            {problemsSolved.count} {problemsSolved.label}.
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-ink-muted">
            {cpPlatforms.map((c) => (
              <li key={c.id}>
                <a href={c.href} className="text-iris hover:underline" target="_blank" rel="noopener noreferrer">
                  {c.platform}
                </a>{" "}
                — {c.title}, {c.rating} {c.ratingLabel}
                {c.distinction ? ` (${c.distinction})` : ""}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="py-10">
          <h2 className="font-display text-2xl font-semibold">Skills</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.id}>
                <h3 className="font-mono text-xs uppercase tracking-wider text-ink-faint">{g.title}</h3>
                <p className="mt-2 text-ink-muted">{g.skills.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-line pt-6 text-sm text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Explore the interactive version in a modern browser.
        </footer>
      </div>
    </div>
  );
}
