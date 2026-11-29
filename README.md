# Portfolio site

Professional site of José Luis Cruz Balderas, CFA. Static site built with Astro.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | Build to `dist/` |
| `npm run check` | Type and template check |
| `npm run preview` | Serve the build locally |

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. The site URL and base path come from the `SITE_URL` and `BASE_PATH` environment variables, so moving to another host only means setting those two.
