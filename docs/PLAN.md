# Plan · Portfolio site

Spec and delivery plan for the site described in the root `CLAUDE.md`. Part A is the product spec. Part B is the delivery plan: each part has a goal, a checklist, the tests that must pass and success criteria. Work the parts in order.

**Updated 21 Dec 2026** from the maintainer's brief (`context/owner-brief-2026-12-21.md`, local only), which also holds the approved copy in English and Spanish. Parts 9 to 15 are new. The maintainer approved the plan and its proposals the same day; the dates are targets, earlier is better.

Other inputs: comparables research and the maintainer's decisions. Their locations, and the parts of the plan that are not public, are in `context/plan-private.md` (local only).

# Part A · Spec

## 1. Vision

A clean, visual site where a recruiter understands in 10 seconds who Luis is and can reach his CV, and a CFO or founder sees tools that work, can open them, and knows how to start a conversation. In English and Spanish. The site shows and links; products live apart.

## 2. Pages

Every page exists in English and Spanish. The approved copy is used exactly as written: nobody on the team writes or translates copy.

| Page | Content |
|---|---|
| **Home** | Name "José Luis Cruz Balderas, CFA, AFM" and photo. Headline: **"I build the tools finance runs on."** Label above it: "Credit & Portfolio Analytics". Subline: "CFA charterholder with the AFM accreditation, working on financial models, financial process automation and credit portfolio analytics." **Two doors:** "Hiring" (CV, LinkedIn, About) and "Need a project done" (Work with me, Contact). Proof strip. Featured project (one config value; Portfolio Optimizer at release). "What I’m building": every other published project, in the configured order, including `planned` ones. Latest articles, only when one exists. Footer with contact |
| **Projects** | Index of project cards, filterable by domain and by status |
| **Project page** | One template for all projects (section 4) |
| **Games** | A section apart from the professional projects. One card at release: Reto Financiero, in construction. The section is bilingual; the games are in Spanish and the English card says so. The nav entry sits behind one config value |
| **Articles** | Index and article page (category, cover image, date, tags, share buttons). No article at release: the page shows "Articles are coming soon" and stays in the menu (one config value hides it). The sample article is removed. Comments in v2 |
| **About** | Story, skills (with tool icons), languages, education, "Credentials" grid (AFM right after the CFA charter), honors, testimonials, CV download (PDF, no phone number). Testimonials stay in English on the Spanish page, except the one written in Spanish, which shows its original there |
| **Work with me** | Three areas, as examples, in this order: financial models, financial process automation, portfolio and credit analytics. For each: the typical problem, the deliverable, the format. No prices on the page. CTA: email or a short call |
| **Contact** | Email, LinkedIn and GitHub, from `src/site.config.ts`. No phone. No form at the quiet release (section 7) |
| **404** | The host serves a single 404 page. It shows the approved text in both languages |

## 3. Navigation and languages

Top bar: Projects · Games · Articles · About · Work with me · Contact, and the language switch. Name on the left links home. Mobile: collapsible menu.

- English is the default. The switch leads to the same page in the other language, never to the home.
- Correct `lang`, canonical and `hreflang` (`en`, `es`, `x-default` to English) on every page, and both languages in the sitemap.
- **URL structure:** English stays at the root (`/projects/portfolio-optimizer/`); Spanish mirrors it under `/es/` with the same slugs (`/es/projects/portfolio-optimizer/`). The switch then only adds or removes `/es`, and no table of translated slugs has to be maintained.
- **Organisation of copy and content:** see "Languages" in `docs/CONTRACTS.md`.

## 4. Project page template

In this order:
1. Title, one-line summary, status badge, tool icons (Python, SQL, Excel, Streamlit...).
2. Action buttons that carry the logo of the product or tool: Streamlit to open the app, GitHub for the code, Excel to download the model, YouTube for the video. Each button has a short label and an accessible name, and appears only if its link exists. If a brand logo is not available, use a neutral icon. On a Spanish page whose app is in English, a line next to the button says so.
3. The question: the business problem as a lead line right under the title (from the `question` field, not repeated in the body).
4. How it works: method and assumptions.
5. What it shows: screenshots, each with a one-line caption. Standalone figures are optional and always carry their caveat; the Portfolio Optimizer page has screenshots only.
6. Limits and next steps.
7. Data note: source of the data and confidentiality statement. When securities or products are named, the educational disclaimer goes above the screenshots, not here.
8. Feedback: at the quiet release, a button that opens an email with the project name in the subject. The text box replaces it later (section 7).
9. Closing CTA: "Hiring for this?" / "Want this for your team?".

A project without its full write-up shows the header and one approved line (see `docs/CONTRACTS.md`). An unfinished app is never linked.

## 5. Visual direction

Follow the design system in `CLAUDE.md`. Light background, white rounded cards with a soft line border, violet for actions, blue for links, aqua only for data. Space Grotesk headings, Inter body. Status badges: Live (aqua), In construction (violet outline), Planned (gray). Generous whitespace; nothing dense.

## 6. Projects and games

| Order | Project | Status at the quiet release | Notes |
|---|---|---|---|
| 1 | Portfolio Optimizer | Live | Featured. App and repo are public. The flagship page: it gets the most care |
| 2 | Financial Model Builder | In construction | New name of the three-statement financial model. No code link |
| 3 | Credit Portfolio Analytics | Planned | Absorbs "Debt markets" |
| 4 | Prelegal | In construction | Always last |

The first three carry the emphasis. Order and featured project are one config value each. The trading workstation is hidden (`draft: true`), not deleted. "Debt markets" is no longer a project. Reto Financiero moves to Games. A planned project reads "Coming soon" / "Próximamente" and has its own line on its page.

## 7. State matrix

"Quiet" is the quiet release of 2 Jan 2027. "Window" is 2 to 15 Jan 2027, before the public announcement of 15 Jan.

| Feature | State | Reason |
|---|---|---|
| Home with two doors | built, copy changes in Quiet | Serves both readers from the first screen |
| Project template | built, extended in Quiet | Core of "show and link" |
| Portfolio Optimizer page, Live | Quiet | The app is finished and public |
| Projects list of section 6 | Quiet | Maintainer, 21 Dec |
| Spanish version, language switch, `hreflang` | Quiet | Moved from v2 (maintainer, 21 Dec) |
| AFM in the name and in Credentials | Quiet | Exam passed on 17 Dec 2026 |
| New order and copy of Work with me, About, subline | Quiet | Maintainer, 21 Dec |
| Games section with a placeholder card | Quiet | Scope addition (maintainer, 21 Dec) |
| Feedback button by email on each project page | Quiet | Scope addition (maintainer, 21 Dec) |
| Analytics with events per project (Umami Cloud, free plan) | Quiet | Scope addition (maintainer, 21 Dec); replaces "no analytics" |
| Custom domain and contact email | Quiet | Moved from v2. Domain bought (27 Dec): luiscruzfinance.com. The email waits for its mailbox to be tested |
| CV PDF, one page, no phone number | Quiet | Provided by the maintainer |
| Sample article removed; "Articles are coming soon" | Quiet | No article at release |
| Remove `noindex` | Quiet | Last step of the release |
| README, licence, "How it was built", working log out of `main` | Quiet | The repo as a recruiter sees it |
| Playable Reto Financiero | Window | Waits for its own brief (hosting, licences, mobile test) |
| Feedback text box and Contact form | Window | Estimate first; needs a form service, spam protection and a privacy notice in both languages |
| Prelegal rebrand | Window | Separate work; the site only updates its card |
| First real article | when it exists | Nothing waits for it |
| Content schema with link validation, data notes, sitemap, favicon, 404, testimonials | built | v1 of 29 Nov |
| Comments on articles | v2 | Depends on the final host |
| Case studies with clients | deferred | Only when real and with permission |
| Newsletter, search | deferred | Not needed at this size |
| Login, shop | out of scope | Static site; products live apart. The game is the one thing meant to be played on the site |

# Part B · Delivery plan

**Sign-off gates:** Part 1 and Part 4 (passed); the plan update (Part 9, before building); the preview of 30 Dec (Part 14); the quiet release. Parts 9 to 13 run without stopping (maintainer, 21 Dec): conservative choices are logged and reported once at the end. The domain and the release still wait for the maintainer's explicit word.

The plan is a framework: parts can be split, reordered or reassigned when the context calls for it, with the decision logged in `worklog/STATUS.md` (see "How to work" in `CLAUDE.md`). Changes of scope go to the maintainer.

**Who does what:** Part 2 devops · Part 3 content-editor · Parts 4 to 7 site-builder with content-editor · Part 8 site-builder with reviewer · Part 9 content-editor and site-builder · Part 10 content-editor with site-builder · Part 11 content-editor with site-builder · Part 12 devops with site-builder · Part 13 devops with content-editor · Part 14 reviewer and devops · Part 15 as assigned. Every part ends with a reviewer PASS (see the loop in `CLAUDE.md`): a change review for Parts 9 to 13, one full review in Part 14.

## Part 1 · Plan

Goal: an approved spec and plan.
- [x] Maintainer reviews `CLAUDE.md`, this plan and `CONTRACTS.md`
- [x] Maintainer confirms the project list and states (section 6)
- [x] Maintainer approves (28 Nov 2026)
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
Success: maintainer approves the visual direction. Sign-off gate. Approved by the maintainer on 28 Nov 2026: two solid doors, neutral cards, single gradient bar.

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
Success: copy approved by the maintainer.

## Part 7 · Articles

- [x] Articles collection, index and article page
- [x] One lorem ipsum placeholder article with cover image, category and tags, shown during the preview as a sample (maintainer's change of plan, 29 Nov): listed with a "Sample" badge and the notice "Sample article to preview the layout."
- [x] "Articles are coming soon" on the Articles page while no real article exists
Success: the article page renders like the v0 article (category, cover, date, tags, share) and adding a new article is just adding a Markdown file.

## Part 8 · Visual and quality pass

- [x] Responsive check, keyboard navigation, alt text, contrast (Chromium)
- [ ] Browser and device checks: Firefox, Safari, a real phone, a screen reader (by hand, by the maintainer; checklist in `docs/reviews/part-8-2026-11-29.md` and the site-builder entry in `worklog/STATUS.md`)
- [x] Meta tags and social preview image
Tests: Lighthouse accessibility at least 95 on home and project page.

## Part 9 · Bilingual foundation

Dates: 22 to 23 Dec. Starts when the maintainer approves this plan.
- [x] Maintainer approves the plan, the URL structure and the organisation per language (21 Dec 2026). Sign-off gate
- [x] Project files follow section 6 in both languages, and the sample article is removed (brought forward from Part 10: the new rules cannot build with the old list)
- [x] Approved Spanish page copy in `src/copy/es/` (brought forward from Part 11: the types require it)
- [x] Schema and copy types updated to `docs/CONTRACTS.md`
- [x] Routes under `/es/`, language switch, `lang`, canonical, `hreflang`, sitemap, dates per language
- [x] Config values: featured project, project order, Games and Articles nav entries, analytics
- [x] Header fits the longer name, six entries and the switch, in both languages
Tests: build; `astro check`; a missing Spanish string or project file fails the build (tested, then restored); the switch on every page leads to its counterpart.
Success: every page renders in both languages from one set of components.

## Part 10 · English content and new sections

Dates: 23 to 24 Dec.
- [x] Name with AFM everywhere; AFM credential; badge without metadata; approved copy of Home, About, Work with me and Articles
- [x] Portfolio Optimizer live with its copy, screenshots and captions
- [x] Games page and card; feedback button; stand-in images removed
- [x] Social preview image rendered again
Tests: build; link check; 375px, 768px and 1440px.
Success: the approved English copy matches the brief character for character.

## Part 11 · Spanish content

Dates: 24 to 27 Dec.
- [x] Spanish of the pages built in Part 10; Spanish social preview image; every page read against the brief
- [x] Every string without approved Spanish is listed for the maintainer, never filled in by the team
Tests: as Part 10, plus a comparison of each Spanish string with the brief.
Success: no English left on a Spanish page except what the maintainer decided to keep (testimonials, credential and product names).

## Part 12 · Domain, analytics, CV

Dates: 26 to 29 Dec, as each input arrives.
- [x] Repository ready for Cloudflare Workers with static assets (Pages first, changed the same day before anything was connected): `SITE_URL`, `BASE_PATH` and `NOINDEX` from the environment, `astro check` in the build command, Node version pinned (replaces the domain on GitHub Pages; maintainer, 27 Dec)
- [ ] Cloudflare connected by the maintainer, with the domain, HTTPS and `www` redirecting to it; target 28 Dec
- [ ] Contact email on the site and in `CLAUDE.md`, once its mailbox is tested
- [x] Umami behind one config value (off until the site id exists), with events: open app, open repo, download CV, language switch, go to Contact (play the game comes with the game)
- [ ] New CV PDF in place of the placeholder; no phone number, metadata checked
Tests: English pages, Spanish pages and the 404 on the domain, with HTTPS and `noindex`; `www` redirects; the GitHub Pages copy still works, with its canonical on the domain; each event arrives once; no cookies set; with the config value empty no script loads.
Success: the site works at its final address.

## Part 13 · The repository as a recruiter sees it

Dates: 28 to 29 Dec.
- [x] README; "How it was built"; MIT licence for the code and all rights reserved for the content
- [x] The working log and the reviews leave `main`, except one sample full review (`docs/reviews/part-8-2026-11-29.md`); they live in `worklog/`, a local folder outside git, until the maintainer creates a private repository
- [x] One word for the person who decides, "maintainer", in the files that stay
- [x] Agent files and `CLAUDE.md` point to the new log
- [x] Repository description, link and topics; new commits use the GitHub noreply address (approved)
Success: a visitor understands what the site is and how it was built without reading internal notes.

## Part 14 · Quiet release

- [ ] 29 Dec: full review of the whole site in both languages
- [ ] 30 Dec: preview reviewed by the maintainer. Sign-off gate
- [ ] 31 Dec and 1 Jan: the maintainer's hand checks (Firefox, Safari, a real phone, a screen reader). Nothing is published on these two days (maintainer, 27 Dec); fixes wait, with a change review, for 2 Jan
- [ ] 2 Jan: definition of done met, `noindex` off, deployed and checked live
Tests: Lighthouse accessibility at least 95 on home and Portfolio Optimizer page, in both languages.

## Part 15 · Window before the announcement

Dates: 2 to 15 Jan 2027.
- [ ] Playable Reto Financiero, when its brief arrives
- [ ] Feedback text box and Contact form, if the maintainer approves the estimate
- [ ] GitHub username change: one config value on the site, then the links in the repos
- [ ] Full review before 15 Jan

## Definition of done (quiet release)

- [ ] Live at the custom domain with HTTPS; every link works in both languages
- [ ] No lorem ipsum anywhere, on the site or in its content files; the sample article and the stand-in images are gone
- [ ] No placeholder file or link (CV, images, `#placeholder`). A project or game in construction or planned may ship with its approved summary and the approved one-line notice
- [ ] Every string on the site is approved by the maintainer, in both languages
- [ ] Remove the `noindex` meta tag, on the maintainer's word: `NOINDEX` set to `false` in the build variables of Cloudflare, then a new build. Before that, `workers_dev` set to `false` in `wrangler.jsonc`, so the site answers only on the domain. The GitHub Pages copy keeps the tag
- [ ] Build and `astro check` clean in CI
- [ ] No employer confidential information; data notes and disclaimers present
- [ ] Analytics events checked
- [ ] Maintainer approved the preview, and the Portfolio Optimizer page
- [ ] Working log updated
