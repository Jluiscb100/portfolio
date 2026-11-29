# Plan · Portfolio site

Spec and delivery plan for the site described in the root `CLAUDE.md`. Part A is the product spec. Part B is the delivery plan: each part has a goal, a checklist, the tests that must pass and success criteria. Work the parts in order.

Inputs: comparables research and the owner's decisions. Their locations, and the parts of the plan that are not public, are in `context/plan-private.md` (local only).

# Part A · Spec

## 1. Vision

A clean, visual site where a recruiter understands in 10 seconds who Luis is and can reach his CV, and a CFO or founder sees tools that work, can open them, and knows how to start a conversation. The site shows and links; products live apart.

## 2. Pages

| Page | Content |
|---|---|
| **Home** | Name "José Luis Cruz Balderas, CFA" and photo. Headline (approved 28 Nov): **"I build the tools finance runs on."** Label above the headline: "Credit & Portfolio Analytics". Subline: "CFA charterholder working on credit portfolio analytics, financial models and finance automation." **Two doors:** "Hiring" (CV, LinkedIn, About) and "Need a project done" (Work with me, Contact). Proof strip (CFA charterholder, ex-Nubank, ex-dLocal, tools). Featured project (Portfolio Optimizer) with screenshot and buttons. "What I’m building" section with the project cards (badges stay "In construction"). Latest articles. Footer with contact |
| **Projects** | Index of project cards, filterable by domain and by status |
| **Project page** | One template for all projects (section 4) |
| **Articles** | Index and article page, modeled on the v0 article (category, cover image, date, tags, share buttons). During the preview one lorem ipsum sample article is listed with a "Sample" badge and the notice "Sample article to preview the layout.", so the layout can be reviewed; it is the only place lorem ipsum is allowed and it is removed before the production release. With no article at all the page shows "Articles are coming soon". Real articles are chosen later by the owner. Comments in v2 |
| **About** | Story, skills (with tool icons), languages, education, a "Credentials" grid of badge cards (badge image, name, issuer, date, "Verify" link; a neutral icon and no link where there is no digital badge), honors, a testimonials block from LinkedIn recommendations (four, chosen by the owner, with photo and a link to each recommender's profile), CV download (PDF). Source: the final LinkedIn profile (see `CLAUDE.md`). The new CV is being prepared; use a placeholder PDF until it arrives |
| **Work with me** | Three areas: portfolio and credit analytics (including dashboards), finance automation, and financial models. For each: the typical problem, the deliverable, the format. No prices on the page. CTA: email or a short call |
| **Contact** | Email joseluis.cruz201102@gmail.com, LinkedIn https://www.linkedin.com/in/joseluiscruzbalderas/, GitHub github.com/Jluiscb100. No phone, no form in v1 |

## 3. Navigation

Top bar: Projects · Articles · About · Work with me · Contact. Name on the left links home. Mobile: collapsible menu.

## 4. Project page template

Inspired by what the owner liked in comparables (tool icons, description, images, video, clear links, rounded shapes, good flow), plus what nobody else does (the question, assumptions and limits).

In this order:
1. Title, one-line summary, status badge, tool icons (Python, SQL, Excel, Streamlit...).
2. Action buttons that carry the logo of the product or tool instead of a plain text label, integrated naturally as in Asher Georgy's project cards: Streamlit logo to open the app, GitHub logo for the code, Excel logo to download the model, YouTube logo for the video. Each button has a short label or tooltip and an `aria-label`, and appears only if its link exists. Use an open icon set; if a brand logo is not available, use a neutral icon.
3. The question: the business problem as a lead line right under the title (from the `question` field, not repeated in the body).
4. How it works: method and assumptions.
5. What it shows: screenshots and 2 or 3 figures with their caveat.
6. Limits and next steps.
7. Data note: source of the data and confidentiality statement.
8. Closing CTA: "Hiring for this?" / "Want this for your team?".

## 5. Visual direction

Follow the design system in `CLAUDE.md`. Light background, white rounded cards with a soft line border, violet for actions, blue for links, aqua only for data. Space Grotesk headings, Inter body. Status badges: Live (aqua), In construction (violet outline), Planned (gray). Generous whitespace; nothing dense.

## 6. Initial content

| Project | Status in v1 | Notes |
|---|---|---|
| Portfolio Optimizer (Markowitz and other methods) | In construction until its app URL exists, then Live | Featured. Own repo and Streamlit app |
| Three-statement financial model | In construction | |
| Credit portfolio analytics | In construction | |
| Prelegal (contract drafting assistant) | In construction | |
| Reto Financiero (educational game) | In construction | Social piece |
| Trading workstation (FinAlly) | In construction | Adaptation |
| Debt markets | In construction | |

Confirmed by the owner on 28 Nov 2026: seven projects in construction, with no promised dates. The Portfolio Optimizer switches to Live when its app URL exists; it stays featured and first in the list. The list will change as projects are added.

## 7. State matrix

| Feature | State | Reason |
|---|---|---|
| Home with two doors | v1 | Serves both readers from the first screen |
| Project template and Portfolio Optimizer page | v1 | Core of "show and link" |
| "In construction" cards with status | v1 | Shows direction without promising dates |
| About with CV, Work with me, Contact | v1 | Expected by both readers |
| Articles section, showing "Articles are coming soon" until a real article exists | v1 | Owner's request; real articles chosen later. During the preview one sample article is listed (see section 2) |
| Content schema with link validation | v1 | A "live" project cannot ship without a link |
| Data note and confidentiality line | v1 | Differentiator and protection |
| Deploy workflow and sitemap | v1 | Low cost |
| `noindex` on every page until the v1 release | v1 | Keeps the unfinished site out of search results (owner, 28 Nov) |
| Favicon from the brand colors, SVG with a PNG fallback | v1 | Owner's request (28 Nov) |
| Simple 404 page | v1 | Owner approved (28 Nov); keeps visitors inside the site's design |
| Headline | v1 | Approved by the owner on 28 Nov |
| Comments on articles | v2 | Depends on the final host |
| Contact form | v2 | Needs a form service or a host that provides it |
| Custom domain and email | v2 | Owner decides name and host |
| Spanish version | v2 | LATAM advantage later |
| Testimonials from LinkedIn recommendations | v1 | Real and verifiable; quoted exactly with role and link (as in the v0). Owner picks which ones |
| Case studies with clients | deferred | Only when real and with permission |
| Newsletter, search | deferred | Not needed at this size |
| Login, shop, embedded apps | out of scope | Static site; products live apart |

# Part B · Delivery plan

**Sign-off gates:** Part 1 and Part 4 (visual direction). Other parts proceed without waiting.

The plan is a framework: parts can be split, reordered or reassigned when the context calls for it, with the decision logged in `docs/STATUS.md` (see "How to work" in `CLAUDE.md`). Changes of scope go to the owner.

**Who does what:** Part 2 devops · Part 3 content-editor · Parts 4 to 7 site-builder with content-editor · Part 8 site-builder with reviewer. Every part ends with a reviewer PASS (see the loop in `CLAUDE.md`).

## Part 1 · Plan

Goal: an approved spec and plan.
- [x] Owner reviews `CLAUDE.md`, this plan and `CONTRACTS.md`
- [x] Owner confirms the project list and states (section 6)
- [x] Owner approves (28 Nov 2026)
Success: explicit approval. Sign-off gate.

## Part 2 · Scaffolding

Goal: an Astro site that builds and deploys a placeholder page.
- [x] Create the Astro project (minimal template), `src/` layout per `CONTRACTS.md`
- [x] Tokens in `src/styles/tokens.css`, global styles, self-hosted fonts
- [x] Base layout with header, nav and footer
- [x] GitHub Actions workflow to deploy to GitHub Pages
- [x] Fill the Commands section of `CLAUDE.md`
Tests: `npm run build` passes; `npx astro check` passes.
Success: the placeholder page is live at the temporary URL with the right fonts and colors.

## Part 3 · Content model

Goal: content collections with the schema of `CONTRACTS.md`.
- [x] `src/content.config.ts` with `projects` and `articles`
- [x] One Markdown file per project from section 6
- [x] Validation: a `live` project without `appUrl` or `repoUrl` fails the build
Tests: build passes with valid content; a deliberately broken file fails the build (then removed).
Success: all projects load with correct types.

## Part 4 · Home

Goal: the home page with the two doors.
- [x] Hero with the approved headline, two doors, proof strip
- [x] Featured project card, "In construction" grid, latest articles (hidden until an article exists)
Tests: build; check at 375px, 768px and 1440px.
Success: owner approves the visual direction. Sign-off gate. Approved by the owner on 28 Nov 2026: two solid doors, neutral cards, single gradient bar.

## Part 5 · Projects and project page

Goal: index with filters and the template of section 4.
- [x] Project cards and filters (domain, status)
- [x] Project page template with tool icons and conditional buttons
- [x] Portfolio Optimizer page from the template; while its content is a placeholder it shows the header and one line; real text, links and screenshots when the app is live
Tests: build; every button points to a real URL; no empty sections render.
Success: the Portfolio Optimizer page reads well end to end.

## Part 6 · About, Work with me, Contact

- [x] About with skills icons, education and CV PDF download
- [x] Work with me with the three areas
- [x] Contact page
Success: copy approved by the owner.

## Part 7 · Articles

- [x] Articles collection, index and article page
- [x] One lorem ipsum placeholder article with cover image, category and tags, shown during the preview as a sample (owner's change of plan, 29 Nov): listed with a "Sample" badge and the notice "Sample article to preview the layout."
- [x] "Articles are coming soon" on the Articles page while no real article exists
Success: the article page renders like the v0 article (category, cover, date, tags, share) and adding a new article is just adding a Markdown file.

## Part 8 · Visual and quality pass

- [x] Responsive check, keyboard navigation, alt text, contrast (Chromium)
- [ ] Browser and device checks: Firefox, Safari, a real phone, a screen reader (by hand, by the owner; checklist in `docs/reviews/part-8-2026-11-29.md` and the site-builder entry in `docs/STATUS.md`)
- [x] Meta tags and social preview image
Tests: Lighthouse accessibility at least 95 on home and project page.

## Definition of done (v1)

- [ ] Live at the temporary URL; every link works
- [ ] Placeholders: allowed in the v1 preview; all removed or replaced before the production release
- [ ] Remove the `noindex` meta tag (set `noindex: false` in `src/site.config.ts`)
- [ ] Remove the sample article (the only lorem ipsum on the site)
- [ ] Build and `astro check` clean in CI
- [ ] No employer confidential information; data notes present
- [ ] Owner approved home, Portfolio Optimizer page and copy
- [x] `STATUS.md` updated
