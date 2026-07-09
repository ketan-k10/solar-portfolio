# Ketan Joshi — Solar System Portfolio

An **explorable solar system**. The Sun is *About*; every section is a planet on
its own circular orbit in deep procedural space. Fly around, click a planet, and
its **Captain's Log** opens — two full-height pages flanking the planet, with
page flips for multi-part sections. A query bar ranks the worlds for whatever
you type and warps you to the best match — retrieval as navigation.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind · Three.js /
React-Three-Fiber / drei · zustand · Framer Motion. Fully static export.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site → ./out
```

> Node 18.18+ (Node 20 recommended).

## Controls

| Input | Action |
| --- | --- |
| Drag / scroll | Orbit / zoom the system |
| Click a planet (or the bottom dock) | Warp in + open its log |
| `‹` `›` on the page edges, or ← → | Flip log pages |
| ✕, or Esc | Back to system view |
| `/` then type | Query-warp — ranks worlds, Enter flies to the best match |

---

## Where things live

| Area | What it is |
| --- | --- |
| `data/worlds.ts` | **The solar-system registry** — Sun + one planet per section (orbit, size, color, speed) |
| `data/*.ts` | All real content (profile, experience, projects, competitive, skills, socials) |
| `components/book/pages.tsx` | **The log registry** — each world's page spreads, rendered from /data |
| `components/book/Book.tsx` | The open-book UI (full-height pages, flips, keyboard) |
| `components/experience/` | WebGL: SolarCanvas · SolarSystem · Sun · Planet · staging (per-world 3D) · shaders |
| `components/experience/staging.tsx` | Per-world identity: sun flares, metric rings, project moons, trophy stars, asteroid belt, beacon |
| `components/ui/` | HUD dock · QueryBar · WarpFlash · IntroHint · LoadingScreen |
| `components/fallback/` | SSR 2D summary (SEO, no-WebGL, reduced-motion) |
| `store/useSystemStore.ts` | zustand: focused world, hovered, open spread, ready |
| `lib/` | device tiers · orbit/camera math · query-warp index |

### Add or edit a section
1. Content: edit the matching `data/*.ts` file.
2. New world: add an entry to `data/worlds.ts` **and** a spreads entry in
   `components/book/pages.tsx`. Orbit rings, dock, query index, and camera all
   follow automatically.

### Nice detail
The 3D reacts to the book: on the Projects world, the moon matching the open
page glows — flip to Smart-Ride and the second moon lights up.

---

## Performance & fallbacks
- **Adaptive quality tiers** (`lib/useDeviceTier.ts`) scale star counts and DPR
  for phones / low-core machines; a **PerformanceMonitor watchdog** lowers
  resolution live if FPS sags.
- Everything procedural — no texture downloads; instanced asteroid belt; additive
  sprite glows instead of bloom.
- three.js is **lazy-loaded**; the prerendered HTML is a full 2D summary for
  crawlers, no-WebGL browsers, and `prefers-reduced-motion` users.

---

## Assets to add (optional)
See [`public/ASSETS.md`](./public/ASSETS.md): `Ketan_Joshi_Resume.pdf`, `og.png`
(1200×630), `photo-about.jpg`, `photo-cool.jpg`, and project demo media wired
via `data/projects.ts`. Everything works with placeholders until then.

---

## Push to GitHub

```bash
git remote add origin https://github.com/ketan-k10/solar-portfolio.git
git branch -M main
git push -u origin main
```

## Deploy (Netlify)
[`netlify.toml`](./netlify.toml) is preconfigured (build `npm run build`,
publish `out`). Either import the GitHub repo at app.netlify.com → *Add new
site*, or:

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=out
```

Then update `SITE_URL` in [`app/layout.tsx`](./app/layout.tsx) to your final URL
(used for canonical + Open Graph tags).

---

Built by Ketan Joshi.
