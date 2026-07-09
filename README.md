# Ketan Joshi — Solar System Portfolio

An **explorable solar system** portfolio. The Sun is *About*; each section is a
planet on its own orbit. Fly between worlds, click a planet to enter it. Built to
be immersive on a laptop *and* smooth on a phone — with a clean 2D fallback so it
never fails a recruiter or a crawler.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind · **Three.js /
React-Three-Fiber / drei** · **zustand** · Framer Motion. Ships as a static export.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site → ./out
```

> Node 18.18+ (Node 20 recommended).

---

## How it's organized

| Area | What it is |
| --- | --- |
| `data/worlds.ts` | **The solar-system registry** — the Sun + one planet per section |
| `data/*.ts` | All content (profile, experience, projects, competitive, skills, socials), typed against `types/` |
| `store/useSystemStore.ts` | zustand state: which world is focused, hover, loading |
| `components/experience/` | The WebGL scene — `SolarCanvas`, `SolarSystem`, `Sun`, `Planet`, `OrbitRing`, `Starfield`, `CameraRig` |
| `components/ui/` | 2D overlay — warp `Hud`, `WorldPanel`, `LoadingScreen` |
| `components/fallback/` | The SSR 2D summary (SEO + no-WebGL) |
| `lib/` | `useDeviceTier` (quality tiers), `space` (orbit/camera math), `utils` |

### Add / retheme a world
Edit one entry in [`data/worlds.ts`](./data/worlds.ts) — give it an orbit radius,
size, color, and blurb. The 3D system, the warp dock, and the content panel all
update automatically. No other file changes.

---

## Performance & accessibility
- **Adaptive quality tiers** (`lib/useDeviceTier.ts`): star counts, DPR cap, and
  bloom scale down on phones / low-core machines.
- three.js is **lazy-loaded** (client only) — the initial HTML is the fast 2D
  summary; the 3D mounts over it on capable devices.
- **Reduced-motion / no-WebGL** → the SSR 2D fallback (real content, SEO-safe).

---

## Assets to add
Drop into [`/public`](./public) (see [`public/ASSETS.md`](./public/ASSETS.md)):
`Ketan_Joshi_Resume.pdf` and `og.png` (1200×630). The site works without them.

---

## Deploy (Netlify)
Config is in [`netlify.toml`](./netlify.toml) (build `npm run build`, publish
`out`). Import the repo in Netlify, or:

```bash
npm i -g netlify-cli && npm run build && netlify deploy --prod --dir=out
```

Update `SITE_URL` in [`app/layout.tsx`](./app/layout.tsx) when you point a custom
domain at it.

---

Built by Ketan Joshi.
