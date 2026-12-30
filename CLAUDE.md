# Portfolio site · Luis Cruz, CFA

## Where the project is

Read this first. Everything below it is detail.

**Status (30 Dec 2026): Parts 1 to 8 are done and deployed as a preview. The maintainer's brief of 21 Dec (`context/owner-brief-2026-12-21.md`, local only) changed the scope; he approved the updated plan the same day. Parts 9 to 11 are done (reviewer PASS) and deployed to the preview; Part 12 is under way: the site is live, with `noindex`, at https://luiscruzfinance.com on Cloudflare Workers, with the contact email and the CV in place, Umami analytics on and the Financial Model Builder page live; Part 14 is the release. To resume, read "Resume here" at the top of `worklog/STATUS.md`.** The backup copy is at https://jluiscb100.github.io/portfolio/ from the public repo https://github.com/Jluiscb100/portfolio. The delivery plan is `docs/PLAN.md`; work the parts in order and do not start a part before the previous one meets its success criteria. **Quiet release: 2 Jan 2027. Public announcement: 15 Jan 2027.**

## Identity on the site

- Name: **José Luis Cruz Balderas, CFA, AFM** (add new credentials only when the maintainer says so). Short form where space is tight: **Luis Cruz, CFA, AFM**. Every version of the name on the site keeps both.
- "CFA" never goes in a domain, an email address or a handle. Nothing on the site suggests that the CFA Institute or the Financial Modeling Institute endorses a tool.
- Photo: `public/images/profile/profile.jpg`.
- Email: contact@luiscruzfinance.com · GitHub: https://github.com/Jluiscb100 · LinkedIn: https://www.linkedin.com/in/joseluiscruzbalderas/. The GitHub user will change; the site keeps each in one config value.

## What this is

The **professional site** of Luis Cruz: his professional presence for employers and clients, professional in substance and warm in tone. A CFA charterholder with the AFM accreditation in Mexico City (ex-Nubank credit portfolio analytics, ex-dLocal payments optimization). The site is a **showcase that shows and links**: each product (a portfolio optimizer, a financial model builder, a credit analytics tool, etc.) lives in its own repo and app, and the site gives it a project page. The site is in English (default) and Spanish. Finance games have their own section, apart from the projects.

Two readers, two doors on the home page:
- **Hiring:** recruiters and hiring managers for remote roles or contracts (LATAM, Canada, US, Europe).
- **Projects:** fintechs, lenders and finance teams that need credit portfolio analytics, finance automation or financial models.

## Documentation map

| File | What it is | When to read it |
|---|---|---|
| `docs/PLAN.md` | Product spec (what) and delivery plan by parts (how), with the state matrix | Always, before any work |
| `docs/CONTRACTS.md` | The binding content contract: collections, frontmatter fields, validation rules | Before adding or changing content or schemas |
| `worklog/STATUS.md` | "Resume here" snapshot at the top, then the build log, one section per agent, newest first | To resume work. **Local only, not in git** since 21 Dec 2026, like the reviews |
| `context/` | **Local only, never published.** The maintainer's brand identity, positioning, English voice, style, red lines and final LinkedIn profile, and his brief of 21 Dec 2026 with the approved copy in both languages, copied from his private notes, plus the non-public parts of the plan (`context/plan-private.md`). See `context/README.md` | Before any design or copy work |
| `worklog/reviews/` | One file per review: `part-N-*.md` and `final-*.md` for full reviews, `change-*.md` for change reviews. The repo keeps one sample: `docs/reviews/part-8-2026-11-29.md` | Before closing a part |

## The agent team

The main session is the **orchestrator**: it reads the plan, assigns each part to the owning agent, runs the reviewer after every part, routes findings back to the owner of the file, and asks the maintainer (Luis) at the sign-off gates. It does not write site code itself.

| Agent | Owns | File |
|---|---|---|
| site-builder | pages, layouts, components, styles, `src/lib/` helpers, favicon | `.claude/agents/site-builder.md` |
| content-editor | content schema, Markdown content, site config, copy drafts | `.claude/agents/content-editor.md` |
| devops | setup, config, dependencies, CI, deploy, `.gitattributes` | `.claude/agents/devops.md` |
| reviewer | independent review; reports, never fixes | `.claude/agents/reviewer.md` |

**The loop for each part:** orchestrator assigns, owner agent builds and logs evidence in `worklog/STATUS.md`, reviewer checks against the part's success criteria and writes `worklog/reviews/part-N-*.md`, findings go back to the owning agent, repeat until PASS. At a sign-off gate, the orchestrator shows the maintainer the result and waits.

**Continuous work (maintainer, 21 Dec 2026).** Parts 9 to 13 run without stopping for the maintainer. When a decision comes up, take the most conservative option, log it with its alternative, and go on; the reviews stay the same, and the maintainer's sign-off comes once, at the end, on a single report. Stop and ask only when something is hard to undo or important: publishing to production or removing `noindex`, the domain or the DNS, rewriting or deleting git history, or deleting files that cannot be recovered. Missing copy is never written or translated: leave the marker and list it.

**Model per task.** The orchestrator picks the model when it assigns a task, by the task and not by the agent:
- the strongest available model for deciding, planning, judging, deep reviews and ambiguous or high-risk work;
- a mid-tier model for building what the plan and the contracts already specify;
- the lightest model for mechanical tasks (renaming, moving, searching, running commands).

When the choice is not the obvious one, it is logged in `worklog/STATUS.md` with the reason.

**Two review levels.**
- **Change review**, for small fixes: only the changed files and the pages they affect, plus build, `astro check` and the link check. One Lighthouse run only if the change is visual.
- **Full review**, only when closing a part, before the release, or when the orchestrator judges it necessary: everything in `.claude/agents/reviewer.md`.

The orchestrator says which level it wants when it calls the reviewer.

## How to work: a framework, not a straitjacket

This file, `docs/PLAN.md` and the agent files are a framework. The orchestrator and the agents may adjust them when the context calls for it: create an agent for something not foreseen, merge agents, reassign files, split or reorder a part, or swap a minor tool.

- **Log it.** Every such decision goes in `worklog/STATUS.md`: what changed and why.
- **Scope goes to the maintainer.** Adding or removing features, or moving things between v1 and v2, is proposed to the maintainer, not decided.
- **Hard lines only the maintainer can change:** confidentiality and `context/red-lines.md`; never inventing data or figures; no secrets in the repo; `context/` always gitignored and never published; the brand identity; the maintainer's sign-off gates.
- **The reviewer validates everything,** including the orchestrator's own decisions.

There is **no backend** in this project: the site is static and stores no user data. Comments (v2) will come from an external service, not from our own backend.

## Technical decisions

- Astro, static output, content in Markdown content collections with Zod schemas (`src/content.config.ts`).
- Plain CSS with design tokens as CSS custom properties. No CSS framework in v1.
- Fonts self-hosted: Space Grotesk (headings, key figures) and Inter (body), both SIL OFL.
- Hosting: Cloudflare Workers with static assets, no Worker code, at https://luiscruzfinance.com, without `www` (maintainer, 27 Dec 2026; Cloudflare recommends Workers over Pages for new sites). `wrangler.jsonc` holds the name, the folder and the 404; the domains and the build settings live in the Cloudflare dashboard. GitHub Pages stays as a backup copy under `/portfolio/`, always `noindex`, with its canonical on the domain. Keep the site host-agnostic.
- Languages: English at the root, Spanish under `/es/` with the same slugs (see `docs/CONTRACTS.md`).
- Analytics: Umami Cloud, free plan, with events per project, behind one config value. No cookies.
- No forms at the quiet release. A feedback box and a contact form are estimated for 2 to 15 Jan and need the maintainer's approval, an external form service and a privacy notice in both languages.

## Design system

Summary of `context/brand-identity.md` (the full rules live there: color roles, proportions, contrast, typography). Read it before any visual work; if it and this summary disagree, the context file wins.

| Role | Hex |
|---|---|
| Brand violet (accents, buttons, section bars) | `#820AD1` |
| CFA blue, fill | `#3A8DF2` |
| CFA blue, text and links | `#1F6FD4` |
| Data aqua, charts | `#0BA376` |
| Data aqua, text | `#08805D` |
| Ink (main text) | `#1A1A24` |
| Secondary text | `#6B6878` |
| Background | `#FBFAFC` |
| Surface (cards) | `#FFFFFF` |
| Lines | `#E4E1EC`, `#F0EEF5` |
| Alert | `#B45309` on `#FDF3E7` |

These are the whole palette; do not add more. Light mode by default (violet fails contrast on dark backgrounds). Proportion 60% neutral, 30% violet/blue pair, 10% aqua. The violet to blue gradient is the brand concept (traditional finance to technology); use it sparingly. Numbers use tabular figures (`font-variant-numeric: tabular-nums`), applied through `table`, `time` or the `.tabular` class, not globally (in Inter the feature also widens hyphens in running text). Rounded cards, generous spacing, clear hierarchy. Modern and visual, never "default chart" or "static form" looking.

## Coding standards

1. Simplicity first: the most basic solution that solves the problem. No over-engineering, no unnecessary defensive code.
2. Organize in functions and components; one component per file; clear names. Easy to read beats clever.
3. Let errors surface; handle exceptions only where needed.
4. When something fails, find and prove the root cause before fixing.
5. Be concise. Minimal README. No emojis. No em dashes in site copy.
6. Every number shown on the site comes from the linked product or a cited source, never typed from memory.

## Placeholders: never block on missing information

If a piece of content is missing (copy, a link, an image, an article, the CV), do not stop and do not invent facts. Use a clearly marked placeholder and keep building:
- Text: never lorem ipsum. Leave the body empty; the page shows a short approved line instead (see `docs/CONTRACTS.md`). Links: `#placeholder`. Images: leave the field out.
- Mark the content file with `placeholder: true` (see `docs/CONTRACTS.md`).
- Log it under "Pending maintainer input" in `worklog/STATUS.md`.
Before the production release every placeholder is removed or replaced; the reviewer checks it. One exception: a project or game that is in construction or planned may ship with its approved summary and the approved one-line notice.

## Content rules

- Site copy in English and Spanish. The approved copy is in `context/owner-brief-2026-12-21.md`: use it exactly as written. Never write or translate copy; list what is missing for the maintainer. Spanish addresses the reader as "tú". Never cross `context/red-lines.md`.
- Confidentiality: no data, names, metrics or methods from Nubank, dLocal or any employer beyond what the public LinkedIn profile says. Every project uses public or synthetic data and says so.
- Testimonials only from real, verifiable sources: the maintainer's LinkedIn recommendations, chosen by him, each with name, role, date, photo (used with the recommender's permission, shown as provided) and a link to the recommender's LinkedIn profile. Quoted exactly; the only edits are the ones the maintainer approves explicitly (an obvious typo, an omission marked with […], a translation marked "Translated from Spanish"). The Spanish page keeps them in English, except the one written in Spanish, which shows its original. Nothing invented or paraphrased.
- Source of truth for career facts (About page, CV): the maintainer's final LinkedIn profile, `context/linkedin-profile-2026-11-27.md`, with the About section and the AFM facts of the 21 Dec brief on top. Use only what they say.

## Public repo hygiene

The repo is public: it shows the method as well as the site. Tracked files must not contain private paths (the maintainer's notes or local folders), personal notes, or commercial plans (pricing, offers, monetization, product strategy, a domain not yet bought). That content lives in `context/` and `worklog/` (gitignored) and tracked files refer to it by file name only. Every page carries a `noindex` meta tag until the maintainer says otherwise; the GitHub Pages copy keeps it for good.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install the pinned dependencies (`npm ci` in CI) |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | Static build to `dist/` |
| `npm run check` | `astro check`: types and templates |
| `npm run preview` | Serve `dist/` locally |

Three environment variables configure a build, set in the Cloudflare dashboard (the Worker's **Settings** > **Build** > **Build variables and secrets**, not its runtime variables) and in `.github/workflows/deploy.yml`:

| Variable | Meaning | Cloudflare | GitHub Pages | If missing |
|---|---|---|---|---|
| `SITE_URL` | The official address, used in canonical, Open Graph, `hreflang`, sitemap and robots.txt | `https://luiscruzfinance.com` | the same | `http://localhost:4321` |
| `BASE_PATH` | The path this copy is served under; links and assets, never the absolute URLs above. A copy under a subpath gets no sitemap and no CV file: its CV links go to `SITE_URL` | `/` | `/portfolio/` | `/` |
| `NOINDEX` | `false` takes the `noindex` tag off the pages and the `X-Robots-Tag` header off the CV (`src/lib/headers.ts`, Cloudflare only); anything other than `true` or `false` fails the build | not set until the release | `true`, always | `noindex` on |

Cloudflare does not run the GitHub workflow. Its build command is `npm run check && npm run build`, so an error in the check stops the publication; its deploy command is `npx wrangler deploy`, with the Wrangler version pinned in `package.json`, and Node comes from `.nvmrc`, which the workflow reads too.

The site is served under a subpath on GitHub Pages, so every internal link and `public/` asset goes through `withBase()` from `src/lib/withBase.ts`, which takes a root-relative path: `withBase('/projects/')`. Do not prefix `import.meta.env.BASE_URL` by hand.

To serve `dist/` as Cloudflare does, 404 included: `npx wrangler dev`.

To build as GitHub Pages does, in PowerShell: `$env:SITE_URL='https://luiscruzfinance.com'; $env:BASE_PATH='/portfolio/'; npm run build`. Do not set `BASE_PATH` from Git Bash: it rewrites a leading `/` into a Windows path.

Lighthouse (not a project dependency; needs Chrome installed): with `npm run preview` running in another terminal, in PowerShell: `npx --yes lighthouse@13.6.0 http://localhost:4321/ --quiet --chrome-flags="--headless=new" --output=html --output-path="$env:TEMP\lighthouse.html"`, then open that file; repeat with a project page URL. Build and preview must use the same `SITE_URL` and `BASE_PATH` (add the base to the URL), and `dist/` must not be rebuilt in between: a report that lists 404s under "Browser errors were logged to the console" measured an unstyled page and is not valid.
