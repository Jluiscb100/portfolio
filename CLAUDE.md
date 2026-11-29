# Portfolio site · Luis Cruz, CFA

## Where the project is

Read this first. Everything below it is detail.

**Status: Parts 2 and 3 are done; Part 4 (Home) is approved by the owner; Parts 5 to 8 are done (reviewer PASS; Part 6 copy approved by the owner). The work is paused since 29 Nov 2026, waiting for the owner's hand checks (Firefox, Safari, a real phone, a screen reader). To resume, read the "Resume here" section at the top of `docs/STATUS.md`: state, next steps and known items. Open before the production release: those hand checks and the definition of done in `docs/PLAN.md` (placeholders, sample article, `noindex`).** The site is live at https://jluiscb100.github.io/portfolio/ from the public repo https://github.com/Jluiscb100/portfolio. The delivery plan is `docs/PLAN.md`; work the parts in order and do not start a part before the previous one meets its success criteria. Target for the first public version (v1): **30 Nov 2026**, to review with a mentor.

## Identity on the site

- Name: **José Luis Cruz Balderas, CFA** (add new credentials only when the owner says so). Short form where space is tight: **Luis Cruz, CFA**. Every version of the name on the site keeps "CFA".
- Photo: `public/images/profile/profile.jpg`.
- Email: joseluis.cruz201102@gmail.com · GitHub: https://github.com/Jluiscb100 · LinkedIn: https://www.linkedin.com/in/joseluiscruzbalderas/.

## What this is

The **professional site** of Luis Cruz: his professional presence for employers and clients, professional in substance and warm in tone. a CFA charterholder in Mexico City (ex-Nubank credit portfolio analytics, ex-dLocal payments optimization). The site is a **showcase that shows and links**: each product (a Markowitz portfolio optimizer, a three-statement model, a credit analytics tool, etc.) lives in its own repo and app, and the site gives it a project page.

Two readers, two doors on the home page:
- **Hiring:** recruiters and hiring managers for remote roles or contracts (LATAM, Canada, US, Europe).
- **Projects:** fintechs, lenders and finance teams that need credit portfolio analytics, finance automation or financial models.

## Documentation map

| File | What it is | When to read it |
|---|---|---|
| `docs/PLAN.md` | Product spec (what) and delivery plan by parts (how), with the state matrix | Always, before any work |
| `docs/CONTRACTS.md` | The binding content contract: collections, frontmatter fields, validation rules | Before adding or changing content or schemas |
| `docs/STATUS.md` | "Resume here" snapshot at the top, then the build log, one section per agent, newest first | To resume work |
| `context/` | **Local only, never published.** The owner's brand identity, positioning, English voice, style, red lines and final LinkedIn profile, copied from his private notes, plus the non-public parts of the plan (`context/plan-private.md`). See `context/README.md` | Before any design or copy work |
| `docs/reviews/` | One file per review: `part-N-*.md` and `final-*.md` for full reviews, `change-*.md` for change reviews | Before closing a part |

## The agent team

The main session is the **orchestrator**: it reads the plan, assigns each part to the owning agent, runs the reviewer after every part, routes findings back to the owner of the file, and asks the owner (Luis) at the sign-off gates. It does not write site code itself.

| Agent | Owns | File |
|---|---|---|
| site-builder | pages, layouts, components, styles, `src/lib/` helpers, favicon | `.claude/agents/site-builder.md` |
| content-editor | content schema, Markdown content, site config, copy drafts | `.claude/agents/content-editor.md` |
| devops | setup, config, dependencies, CI, deploy, `.gitattributes` | `.claude/agents/devops.md` |
| reviewer | independent review; reports, never fixes | `.claude/agents/reviewer.md` |

**The loop for each part:** orchestrator assigns, owner agent builds and logs evidence in `docs/STATUS.md`, reviewer checks against the part's success criteria and writes `docs/reviews/part-N-*.md`, findings go back to the owning agent, repeat until PASS. At a sign-off gate, the orchestrator shows the owner the result and waits.

**Model per task.** The orchestrator picks the model when it assigns a task, by the task and not by the agent:
- the strongest available model for deciding, planning, judging, deep reviews and ambiguous or high-risk work;
- a mid-tier model for building what the plan and the contracts already specify;
- the lightest model for mechanical tasks (renaming, moving, searching, running commands).

When the choice is not the obvious one, it is logged in `docs/STATUS.md` with the reason.

**Two review levels.**
- **Change review**, for small fixes: only the changed files and the pages they affect, plus build, `astro check` and the link check. One Lighthouse run only if the change is visual.
- **Full review**, only when closing a part, before the release, or when the orchestrator judges it necessary: everything in `.claude/agents/reviewer.md`.

The orchestrator says which level it wants when it calls the reviewer.

## How to work: a framework, not a straitjacket

This file, `docs/PLAN.md` and the agent files are a framework. The orchestrator and the agents may adjust them when the context calls for it: create an agent for something not foreseen, merge agents, reassign files, split or reorder a part, or swap a minor tool.

- **Log it.** Every such decision goes in `docs/STATUS.md`: what changed and why.
- **Scope goes to the owner.** Adding or removing features, or moving things between v1 and v2, is proposed to the owner, not decided.
- **Hard lines only the owner can change:** confidentiality and `context/red-lines.md`; never inventing data or figures; no secrets in the repo; `context/` always gitignored and never published; the brand identity; the owner's sign-off gates.
- **The reviewer validates everything,** including the orchestrator's own decisions.

There is **no backend** in this project: the site is static and stores no user data. Comments (v2) will come from an external service, not from our own backend.

## Technical decisions

- Astro, static output, content in Markdown content collections with Zod schemas (`src/content.config.ts`).
- Plain CSS with design tokens as CSS custom properties. No CSS framework in v1.
- Fonts self-hosted: Space Grotesk (headings, key figures) and Inter (body), both SIL OFL.
- Hosting: temporary GitHub Pages URL for v1. Final host and domain are open (decided together with blog comments); keep the site host-agnostic.
- No analytics, no cookies, no forms in v1.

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
- Text: lorem ipsum in the content file only. Lorem ipsum is shown on the site in one place only: the sample article, during the preview, under a "Sample" badge and the notice "Sample article to preview the layout." It is removed before the production release. Everywhere else a placeholder page shows a short approved line instead (see `docs/CONTRACTS.md`). Links: `#placeholder`. Images: a neutral placeholder image in `public/images/placeholders/`.
- Mark the content file with `placeholder: true` (see `docs/CONTRACTS.md`).
- Log it under "Pending owner input" in `docs/STATUS.md`.
Before the production release every placeholder is removed or replaced; the reviewer checks it.

## Content rules

- Site copy in English, warm and natural, following `context/voice-en.md`, `context/style.md` and `context/positioning.md`. Never cross `context/red-lines.md`. Copy is proposed, the owner approves.
- Confidentiality: no data, names, metrics or methods from Nubank, dLocal or any employer beyond what the public LinkedIn profile says. Every project uses public or synthetic data and says so.
- Testimonials only from real, verifiable sources: the owner's LinkedIn recommendations, chosen by him, each with name, role, date, photo (used with the recommender's permission, shown as provided) and a link to the recommender's LinkedIn profile. Quoted exactly; the only edits are the ones the owner approves explicitly (an obvious typo, an omission marked with […], a translation marked "Translated from Spanish"). Nothing invented or paraphrased.
- Source of truth for career facts (About page, CV): the owner's final LinkedIn profile, `context/linkedin-profile-2026-11-27.md`. Use only what it says.

## Public repo hygiene

The repo is public: it shows the method as well as the site. Tracked files must not contain private paths (the owner's notes or local folders), personal notes, or commercial plans (pricing, offers, monetization). That content lives in `context/` (gitignored) and tracked files refer to it by file name only. The site carries a `noindex` meta tag on every page until the v1 release.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install the pinned dependencies (`npm ci` in CI) |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | Static build to `dist/` |
| `npm run check` | `astro check`: types and templates |
| `npm run preview` | Serve `dist/` locally |

`site` and `base` come from the `SITE_URL` and `BASE_PATH` environment variables (set in `.github/workflows/deploy.yml`; defaults `http://localhost:4321` and `/`). The site is served under a subpath on GitHub Pages, so every internal link and `public/` asset goes through `withBase()` from `src/lib/withBase.ts`, which takes a root-relative path: `withBase('/projects/')`. Do not prefix `import.meta.env.BASE_URL` by hand.

To build as GitHub Pages does, in PowerShell: `$env:SITE_URL='https://jluiscb100.github.io'; $env:BASE_PATH='/portfolio/'; npm run build`. Do not set `BASE_PATH` from Git Bash: it rewrites a leading `/` into a Windows path.

Lighthouse (not a project dependency; needs Chrome installed): with `npm run preview` running in another terminal, in PowerShell: `npx --yes lighthouse@13.6.0 http://localhost:4321/ --quiet --chrome-flags="--headless=new" --output=html --output-path="$env:TEMP\lighthouse.html"`, then open that file; repeat with a project page URL. Build and preview must use the same `SITE_URL` and `BASE_PATH` (add the base to the URL), and `dist/` must not be rebuilt in between: a report that lists 404s under "Browser errors were logged to the console" measured an unstyled page and is not valid.
