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

Requires Node.js 22.23.4 or later; `.nvmrc` has the version used to publish.

| Command | Action |
|---|---|
| `npm install` | Install dependencies (`npm ci` for a clean install) |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run check` | Type and template check |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the build locally |

## Deploy

Every push to `main` is checked, built and published twice: by [Cloudflare Workers](wrangler.jsonc), the main host, and by [the deploy workflow](.github/workflows/deploy.yml) to GitHub Pages, a backup copy that is never indexed. The address, the base path and the `noindex` tag come from the `SITE_URL`, `BASE_PATH` and `NOINDEX` environment variables; without `NOINDEX=false` a build is not indexed.

## How it was built

The site was built with AI agents under a written process:

- A [plan](docs/PLAN.md) and [content contracts](docs/CONTRACTS.md) written before building.
- [One role per agent](.claude/agents/), with shared project rules in [CLAUDE.md](CLAUDE.md).
- An independent review before each part is closed ([a sample](docs/reviews/part-8-2026-11-29.md)).
- Decisions at the gates made by the maintainer.

## Licence

Code: [MIT](LICENSE). Text, images and CV: all rights reserved, with third-party exceptions described in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
