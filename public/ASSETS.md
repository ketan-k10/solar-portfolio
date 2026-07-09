# Assets to drop here

Served from the site root (`/`). Add the files with these exact names — nothing
breaks if one is missing.

| File | Size / format | Used for |
| --- | --- | --- |
| `Ketan_Joshi_Resume.pdf` | PDF | The "Résumé" link (fallback + About world) |
| `og.png` | 1200 × 630, PNG/JPG | Link preview on LinkedIn / X |
| `photo-about.jpg` | ~800 × 1000, JPG/WebP | Portrait on the About (Sun) log's left page |
| `photo-cool.jpg` | ~800 × 1000, JPG/WebP | Your "cool" shot on the Contact log's left page |

Project demo media (used in later build phases): drop under `public/projects/`
(e.g. `smart-ride-demo.mp4`, `agentrag-architecture.png`) and reference them in
`data/projects.ts`.

Because the site is a static export, images are served as-is — pre-size /
compress them before adding.
