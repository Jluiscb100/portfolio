# Portfolio site

Professional site of José Luis Cruz Balderas, CFA, AFM, in English and Spanish. It shows the projects and how to get in touch. Each product lives in its own repository and app; the site gives it a project page.

**Live site:** https://jluiscb100.github.io/portfolio/

## Built with

- [Astro](https://astro.build), static output, no backend
- Markdown content collections validated with Zod schemas
- Plain CSS with design tokens
- Self-hosted Space Grotesk and Inter fonts
- TypeScript

## Commands

Requires Node.js 22.23.4 or later.

| Command | Action |
|---|---|
| `npm install` | Install dependencies (`npm ci` for a clean install) |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run check` | Type and template check |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the build locally |

## Deploy

On every push to `main`, [the deploy workflow](.github/workflows/deploy.yml) checks, builds and publishes to GitHub Pages. The site URL and base path come from the `SITE_URL` and `BASE_PATH` environment variables, so another host only needs those two.

## How it was built

The site was built with AI agents under a written process:

- A [plan](docs/PLAN.md) and [content contracts](docs/CONTRACTS.md) written before building.
- [One role per agent](.claude/agents/), with shared project rules in [CLAUDE.md](CLAUDE.md).
- An independent review before each part is closed ([a sample](docs/reviews/part-8-2026-11-29.md)).
- Decisions at the gates made by the maintainer.

## Licence

Code: [MIT](LICENSE). Text, images and CV: all rights reserved, with third-party exceptions described in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
