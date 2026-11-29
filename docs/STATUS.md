# Status · Portfolio site

One section per agent; append only to your own. Newest entry first. Format: `- [YYYY-MM-DD] <status>: <detail>`.
How to append: read the file, insert after this header, write it back. Never use a string-replacement substitution on this file.

---

## Resume here

Snapshot of 29 Nov 2026, written when the owner paused the work. Update this section whenever the work stops; the dated entries below are the history.

**State.** Parts 1 to 8 are built, reviewed (PASS) and deployed. The live site and the `main` branch match: last commit before this snapshot `d7128e0`, CI green. The site is a preview: `noindex` is on, and one lorem ipsum sample article is listed with a "Sample" badge.

**Whose turn it is: the owner's.** Nothing is in progress and no agent is running.

**Next steps, in order.**
1. Owner's hand checks: Firefox, Safari, a real phone, a screen reader, and one shared link. Checklist: `docs/reviews/part-8-2026-11-29.md` (also the site-builder entry of Part 8 below). First things to look at: headings and buttons look bold in Safari; the mobile menu never shows open on load on a real phone; the three "Verify" links on About open the right pages.
2. Route whatever the hand checks find to the owning agent, with a change review.
3. Content the owner still has to provide: see "Pending owner input" below.
4. Production release, when the definition of done in `docs/PLAN.md` is met. Order matters: replace or remove placeholders, remove the sample article (and `public/images/placeholders/cover.svg` and `figure.svg`), then set `noindex: false` in `src/site.config.ts`. Run a full review before it.

**Known items, decided or deferred by the owner.**
- Font loading: a small layout shift when the web fonts arrive (worst 0.037 on Contact, within the "good" band). Deferred until after the release. The real fix is a metric-adjusted fallback font; see `docs/reviews/final-2026-11-29.md`, finding 2.
- Menu button: under heavy CPU slowdown it can paint its icon one frame before its label. No content moves. The owner decided to leave it.
- Short last lines in two recommendation quotes at some widths: cosmetic, the CSS alternatives were worse. Left as is.
- A recommender's role breaks at its hyphen at 1440px ("Cross-" / "Border Payments"): cosmetic, needs a markup change. Not done.
- Every Markdown table is a keyboard stop named "Table", even when it does not scroll. Accepted for now.
- Images inside a Markdown body have no `width` and `height`. Only the sample article has one. Not done.
- Final host, domain, comments on articles and the contact form are v2 (state matrix in `docs/PLAN.md`).

**How to restart a session.** Read `CLAUDE.md` (status line, the loop, model per task, the two review levels, hard lines), then this section, then `docs/PLAN.md` and `docs/CONTRACTS.md`. Before design or copy work read `context/` (local only). Commands are in `CLAUDE.md`. The latest review of each kind is in `docs/reviews/`: `part-8-2026-11-29.md` (full), `final-2026-11-29.md` (full, with the image table and the definition-of-done status), `change-2026-11-29-menu-flash.md` (change review).

**Environment notes.** Windows; set `BASE_PATH` from PowerShell, never Git Bash. A failing build on Windows ends with a libuv assertion after Astro's own error; the error above it is the real one. Playwright's Firefox and WebKit are installed in the user's Playwright cache, outside the project, and stay there at the owner's request. Helper scripts used by agents live in a session scratch folder and are not part of the repo: do not rely on them.

## Orchestrator

- [2026-11-29] Paused at the owner's instruction: "The site is done for now. Stop here; I will do the hand checks later." His last decisions: leave the Menu button as it is; all five wording additions approved (three in CONTRACTS.md, one in reviewer.md, one in CLAUDE.md); the font loading shift waits until after the release and is logged as a known item. The "Resume here" section at the top of this file holds the state, the next steps and the known items.
- [2026-11-29] Mobile menu flash fixed (site-builder): the collapsed state is set in the head before first paint, not by a deferred script; the project filters had the same race and were fixed the same way (scope extension by the builder, judged justified by the reviewer). Badges enlarged to 80px and 120px on the CFA card. Change review PASS (docs/reviews/change-2026-11-29-menu-flash.md): the owner's named test, reproduced independently, shows 0 occurrences in 209 loads at 4x and 6x CPU slowdown and slow 4G, with a control on the previous build that still reproduces the defect. Deployed. STOPPED HERE at the owner's instruction for his hand checks. Open for the owner: one-frame growth of the Menu button under heavy CPU slowdown (no content moves); wording that goes slightly beyond his words in CONTRACTS.md, CLAUDE.md and reviewer.md (listed in the review, finding 2); the font-swap shift, within the good band; the definition of done.
- [2026-11-29] Framework change by the owner, to save time and usage. (1) Model per task: the orchestrator picks the model by the task, not by the agent (strongest for deciding, planning, judging, deep reviews and ambiguous or high-risk work; mid-tier for building what the plan and contracts specify; lightest for mechanical tasks) and logs non-obvious choices here. (2) Two review levels: a change review for small fixes (changed files and affected pages, build, astro check, link check, one Lighthouse run only if visual) and a full review only when closing a part, before the release, or when judged necessary. CLAUDE.md and .claude/agents/reviewer.md updated. First use: the menu flash fix gets a change review that includes the owner's named test (4x CPU slowdown and slow 4G, zero occurrences); it runs on the strongest model because it must reproduce a race and judge a proof.
- [2026-11-29] Owner decisions: fix the mobile menu flash before his phone checks (the menu must never appear open on load and the content must not jump, on any device or connection speed; site-builder fixes, the reviewer reproduces the original test at 4x CPU slowdown and slow 4G and must show zero occurrences); the three badge alt texts approved; badges enlarged to about 80px, 120px on the CFA card; image rule gains the reviewer's two sentences; the article cover is also the share image and must be a raster image at least 1200px wide (CONTRACTS updated). One-off orchestrator edits in content-editor files, comments only: DRAFT marks on the approved alts removed in src/copy/about.ts, a stale comment corrected in src/site.config.ts.
- [2026-11-29] Owner's post-Part 8 decisions applied (content-editor: three credential badges with verification links, approved strings in config; site-builder: "All projects" always on Articles, sample article on the home with its badge, article cover as share image, badges on the cards). Final review PASS with 10 non-blocking findings (docs/reviews/final-2026-11-29.md); all 13 images under public/ follow the new image rule, checked byte by byte. Deployed. STOPPED HERE at the owner's instruction: the next step is his hand checks (Firefox, Safari, a real phone, a screen reader). Open, not fixed, waiting for the owner: (1) a proven layout shift on every page under 896px on slow devices, where the mobile menu shows open before the header script collapses it and the page jumps (site-builder; older than this change); (2) badge size; (3) three badge alt texts to approve; (4) wording additions to the image rule (favicons at the root of public/, what does not count as metadata) and to the cover field in CONTRACTS.md; (5) the definition of done (placeholders, sample article, noindex).
- [2026-11-29] Owner decisions after Part 8: "All projects" shows on Articles always, also under the list; the sample article is listed on the home with its "Sample" badge (removed at release with the article); three credential badges provided with their verification links (CFA charter, Google Advanced Data Analytics, McKinsey.org Forward), used as provided; DELF B2 and PLIUL stay as text cards; the wider CFA card and the four small strings approved; a shared article uses its own cover as the preview image; new image naming rule in CONTRACTS.md (one folder per type, kebab-case names, no metadata); the Playwright browsers stay installed. Routed to content-editor and site-builder; the reviewer confirms every image against the rule. After the deploy the work stops for the owner's hand checks.
- [2026-11-29] Part 8 done in Chromium: reviewer PASS with 14 non-blocking findings (docs/reviews/part-8-2026-11-29.md); Lighthouse accessibility 100 on home, a project page, About, the Articles index and the sample article. Orchestrator decision, validated by the reviewer: the home does not list the sample article (lorem ipsum stays off the home). The owner asked to skip the Firefox and WebKit installs; the instruction reached the site-builder after it had already installed them into the Playwright cache outside the project and run a sweep, so those results are informational and the browser and device checks stay open for the owner to do by hand. Orchestrator fixed findings 2 and 5 (PLAN row, CONTRACTS folder layout). Deployed. Open before the production release: the definition of done (placeholders, sample article, noindex) and the owner's hand checks.
- [2026-11-29] Owner decisions after Part 7: everything done beyond his words is approved; the AFM sentence moves to second place and is reworded by him; Agustin Gandara's role is "Business Optimization Manager, dLocal"; relationship lines become short labels next to the date; the "All projects" link on Articles stays; all Articles labels and the meta description approved. Change of plan: the sample article is visible during the preview with a "Sample" badge and the notice "Sample article to preview the layout."; lorem ipsum is allowed only there; removing it is in the definition of done (CLAUDE.md, PLAN and CONTRACTS updated). New: "Credentials" grid of badge cards on About, as a typed list in src/copy/about.ts (fields in CONTRACTS; badge images and verification URLs pending from the owner). Framework change: site-builder owns public/images/social/ for the social preview image. Part 8 started, including the four carried items.
- [2026-11-29] Part 6 closed (copy approved by the owner; his changes applied exactly, confirmed by the reviewer byte for byte for the four recommendations). Part 7 built (content-editor: hidden draft article, article strings; site-builder: testimonials with photos, Honors, Articles index and article page, draft rule in one helper). Reviewer PASS with 14 non-blocking findings (docs/reviews/part-7-2026-11-29.md); no dead internal link is left. Orchestrator fixed the PLAN leftovers (findings 8 and 9). Deployed. Open for the owner: position of the AFM sentence, Agustin Gandara's job title, the relationship lines, the Articles draft strings, the "All projects" link on the empty Articles page. Next: Part 8 (visual and quality pass).
- [2026-11-29] Part 6 copy approved by the owner with changes (routed to content-editor): one sentence removed and the Vancouver sentence reworded in the About story, chronology kept; both figures back, worded as on his profile; AFM and CAIA sentence added; new Honors section with the hackathon first place; one Work with me sentence reworded, the four "how we work" phrases kept; LinkedIn language labels kept; Bancomext, volunteering and publications stay out. Testimonials: four recommendations chosen by the owner, with name, role, date, photo (with permission, shown as provided) and a link to each recommender's profile; two typo fixes, one marked omission and one translation approved by him (CLAUDE.md content rule updated to match). Part 7: lorem ipsum is never shown; Articles shows "Articles are coming soon" until a real article exists; the placeholder article is a hidden draft (PLAN and CONTRACTS updated). Part 7 started.
- [2026-11-29] Part 6 built (content-editor: copy in src/copy/; site-builder: Part 5 decisions applied, About, Work with me and Contact pages; devops: base path for Markdown body links and images, highlighting off). Reviewer PASS with 19 non-blocking findings (docs/reviews/part-6-2026-11-29.md). Orchestrator decisions before the review, validated by the reviewer: the four unpicked LinkedIn recommendations and two employer figures in the About story were moved to context/part6-held-back.md (red lines: when in doubt it stays out; the reviewer recommends the owner reinstates the figures). After the review the orchestrator aligned the Pending owner input list and two lines of the review file with that hold (finding 1). Deployed for the owner to read. Part 6 closes when the owner approves the copy.
- [2026-11-29] Owner decisions on Part 5: lorem ipsum is hidden (a placeholder project page shows header, summary, tools and one approved line; the full template stays ready); brand logos on action buttons in ink at rest and white on hover; the question becomes the lead line under the title and leaves the body (CONTRACTS and PLAN updated); cards show covers once real screenshots exist; all Part 5 draft labels approved; filter count reads "Showing 3 of 7 projects"; no history rewrite for the temp path. Framework change: new folder src/copy/ owned by content-editor for page copy (About, Work with me, Contact), added to CONTRACTS. Devops fixes routed; Part 6 started.
- [2026-11-29] Part 5 built (content-editor: approved copy, summaries, coverAlt rule, Part 5 labels; site-builder: home changes from the sign-off, projects index with filters, project page template). Reviewer PASS with 15 non-blocking findings (docs/reviews/part-5-2026-11-28.md). Orchestrator removed local temp paths from this log before the commit (finding 1). Deployed. Open for the owner: lorem ipsum project pages under a notice, notice wording, brand marks on action buttons, the unused question field, new draft labels, covers on cards. To route: Markdown body images and code highlighting (devops), notice string and filter count phrase (content-editor, site-builder).
- [2026-11-28] Part 4 sign-off: owner approved the visual direction (two solid doors, neutral cards, single gradient bar) and the copy as written, with changes: new project door sentence; the label above the headline becomes "Credit & Portfolio Analytics" (full name stays in the header); "Ex-Nubank, ex-dLocal." leaves the subline; section title becomes "What I’m building" (badges unchanged); SQL and Excel get neutral icons; the site stays as it is on project status (the owner updates LinkedIn when projects are published); the four extra contract sentences confirmed; coverAlt added to projects in CONTRACTS.md; provisional summaries supplied for all seven projects; Work with me areas for Part 6 are portfolio and credit analytics (including dashboards), finance automation, financial models (PLAN updated). Part 5 started together with the four Part 4 fixes.
- [2026-11-28] Part 4 built (content-editor: home content, placeholder CV and cover; site-builder: home page and reusable project components). Reviewer PASS with 17 non-blocking findings (docs/reviews/part-4-2026-11-28.md). Deployed to the temporary URL (noindex) so the owner can review it. Waiting at the sign-off gate: visual direction, draft copy, and the questions in the review. Findings are routed after the owner answers, since several depend on his choices.
- [2026-11-28] Owner decisions: Portfolio Optimizer shows as In construction until its app URL exists, then Live. Tools: optimizer python, streamlit; three-statement model python, excel; Prelegal nextjs, typescript, python, fastapi; FinAlly nextjs, python, fastapi; Reto Financiero, credit analytics and debt markets none yet. Tools enum gains nextjs, typescript, fastapi. Debt markets domain is credit; audience both for all; date is the date a project is added to the site; slugs confirmed; 404 copy approved; contract clarifications approved and written (image path, placeholder does not waive the live rule, unquoted dates, strict fields). Browser and device checks moved to Part 8. Part 4 started.
- [2026-11-28] Part 3 done: first review FAIL (invented tool on the three-statement model; empty dates became 1970), fixed by content-editor, re-review PASS (docs/reviews/part-3-2026-11-28.md). Additions (404 page, PNG favicon, short name) PASS. Orchestrator edits: content-editor rule 2 reworded to match the contract (placeholder marks unapproved copy, draft hides); article author in CONTRACTS.md set to "Luis Cruz, CFA" per the owner rule that every version of the name keeps CFA. Open for the owner: project facts under Pending owner input, 404 copy, two wording clarifications in CONTRACTS.md. Next: Part 4 (site-builder with content-editor), sign-off gate.
- [2026-11-28] Owner decisions: 404 page and PNG favicon fallback approved as v1 (PLAN state matrix and CONTRACTS updated; site-builder owns public/favicon.png); short name is "Luis Cruz, CFA" and every version of the name keeps CFA (CLAUDE.md Identity). One-off reassignment: site-builder changed shortName in src/site.config.ts (content-editor file) because the header fix depended on it. Old workflow runs from the replaced history deleted with the owner approval. Part 3 built by content-editor; review pending.
- [2026-11-28] Part 2 fixes: reviewer PASS (docs/reviews/part-2-fixes-2026-11-28.md). Before the clean commit the orchestrator applied F1 (.gitignore comment), F2 (target months and a market note moved from PLAN.md section 6 to context/plan-private.md, because the plan says no promised dates), F4 (photo capture date removed from this log) and F5 (ownership table in CLAUDE.md). Left for site-builder in Part 4: F3 (separator between the two name spans). To propose to the owner: N2 (404 page) and F7 (PNG favicon fallback).
- [2026-11-28] Framework decisions (owner instruction: CLAUDE.md, PLAN.md and agent files are a framework; log every adjustment). (1) Part 2 was split across devops, site-builder and content-editor instead of devops alone, because the devops agent does not own src/styles, src/layouts or src/site.config.ts. (2) File ownership changed: site-builder now owns src/lib/** and public/favicon.svg; devops now owns .gitattributes. (3) CONTRACTS.md: added src/lib/ and public/favicon.svg (owner approved), and the noindex flag in site.config.ts. (4) PLAN.md: noindex and favicon added to the state matrix as v1 (owner decisions), remove noindex added to the definition of done. (5) Public repo hygiene: private note paths and the non-public plan rows moved from PLAN.md to context/plan-private.md; rule added to CLAUDE.md. (6) Owner approved replacing the git history with one clean commit, because the early commits contained the removed content and the photo with metadata. (7) Reviewer finding N2 (404 page) not actioned: it is a scope addition and will be proposed to the owner.
- [2026-11-28] Part 2 done: reviewer PASS (docs/reviews/part-2-2026-11-28.md), no blocking findings, 13 non-blocking. Owner chose to make the repo public after GitHub refused Pages on a private repo. Live at https://jluiscb100.github.io/portfolio/. Open decisions for the owner before Part 3: noindex on the temporary URL, favicon, profile photo optimization, src/lib/ in CONTRACTS.md. Next: Part 3 (content-editor), after the owner reviews this report.
- [2026-11-28] Part 1 approved by the owner. Project list confirmed: Portfolio Optimizer live, six projects in construction (three-statement model, credit analytics, Prelegal, Reto Financiero, FinAlly, debt markets). Next: Part 2 (devops).
- [2026-11-28] Agent team defined: site-builder, content-editor, devops, reviewer.
- [2026-11-28] Part 1 in review: CLAUDE.md, docs/PLAN.md and docs/CONTRACTS.md drafted from the comparables research and the owner's decisions. Waiting for owner approval and the project list.

## Pending owner input

- Project files: all seven are still placeholders (lorem ipsum `question` and body). To write per project: the real question and body copy, and a cover image with its `coverAlt`. The seven summaries are the owner's provisional ones of 28 Nov ("they will change as each project is built"). Titles are still drafts from PLAN section 6.
- Portfolio Optimizer: app URL, repo URL, screenshots (with alt text) and the `dataNote` text. When the app URL exists the file switches to `status: live` (the build then requires the link and the `dataNote`).
- Tools not decided yet: Reto Financiero (to be redesigned), credit portfolio analytics, debt markets. Their `tools` are empty.
- Home page, one thing to look at (approved as written, so not changed): the section title "What I’m building" is followed by the description "What I am building now. Each project goes live when you can open it.", which repeats the title.
- New CV PDF (being prepared from the final LinkedIn profile). Until then `public/cv/cv-placeholder.pdf` stands in: one page that says it is a placeholder and points to LinkedIn.
- Real articles (the owner decides later). `src/content/articles/sample-article.md` is the lorem ipsum sample shown during the preview (`placeholder: true`, "Sample" badge and notice). Remove it before production, with `public/images/placeholders/cover.svg` and `figure.svg`, which nothing else shows. Once it is gone and until a real article exists, the Articles page shows "Articles are coming soon" and the "All projects" link.
- Credentials on About: the AFM and the CAIA are added when the owner says so.

## site-builder

- [2026-11-29] Mobile menu flash fixed and badges enlarged (owner's decisions; local only, not committed, not deployed, not reviewed).
  - Mechanism. `BaseLayout.astro` has one inline step in the `<head>`, right after the viewport tag: `<script is:inline>` that adds the class `js` to `<html>`. `SiteHeader.astro` now writes the Menu button with `aria-expanded="false"` in the HTML (no `hidden`), and its CSS under 896px reads `.js .menu-toggle` (show the button) and `.js .menu-toggle[aria-expanded='false'] + .menu` (collapse the menu). The header script only toggles; it no longer sets any initial state.
  - Why it cannot race. A plain inline script in the head runs while the parser is still in the head, before `<body>` exists, so nothing can be painted before it; the stylesheet is a blocking `<link>` in the same head; and the collapsed state is already in the HTML. The first paint therefore has the class, the CSS and the attribute, whatever the CPU or the connection. The module script that Astro defers is no longer part of the initial state, so when it runs nothing reflows. Without JavaScript the class is never set: the button stays `display: none` and the nav is visible, as before.
  - Built markup (Pages-style build). Head: `<meta name="viewport" content="width=device-width, initial-scale=1"><script>document.documentElement.classList.add('js');</script><title>` (the script is a classic inline script, not a module, before the two stylesheet links). Header: `<button class="menu-toggle" type="button" aria-controls="site-menu" aria-expanded="false">`, then `<div class="menu" id="site-menu">` with the nav, then the unchanged deferred `<script type="module">` with the click and Escape handlers. CSS: `.js .menu-toggle[...]{display:inline-flex ...}` and `.js .menu-toggle[...][aria-expanded=false]+.menu[...]{display:none}`, both inside the `max-width: 55.99rem` query.
  - Same race, second place, found by the probe and fixed the same way: the filters of the Projects page were `hidden` until their script ran, so the project list could paint first and then move down (layout shift 0.096 at 768, 0.149 at 412, 0.168 at 375 in the runs before the change). `ProjectFilters.astro` now shows the block through `.js .filters` and the script no longer unhides it. Without JavaScript the block stays hidden and the page is the full list. Not changed: the "Copy link" item of an article also appears with its script, but it also depends on the Clipboard API, sits at the end of the article and produced no layout-shift entry in any load.
  - Proof, reviewer's method. Pages-style build in a private folder, `astro preview`, Chromium, fresh browser context per load, cache off, CPU throttling and the DevTools "Slow 4G" profile over the DevTools protocol, a buffered `PerformanceObserver` for `layout-shift` (every entry and its sources kept). Whether the menu was ever open: a script injected before the page's own code samples, in every animation frame, the computed display and box of `#site-menu`, the top of `main` and the box of the button. A frame counted here is a rendered frame of the main thread; it is at least as strict as what reaches the screen. Nine page types, three loads per page (ten for About at 375), same probe before the change (build of the tree without it) and after.

    | Condition | Width | Loads | Before: menu open in a frame and `main` moved 316 to 73 | Before: layout-shift entry naming `main` | Before: worst total shift | After: menu open | After: `main` moved | After: entry naming `main` | After: worst total shift |
    |---|---|---|---|---|---|---|---|---|---|
    | CPU 4x | 375 | 34 | 10 | 9 | 0.356 | 0 | 0 | 0 | 0.021 |
    | CPU 4x | 412 | 27 | 7 | 7 | 0.312 | 0 | 0 | 0 | 0.036 |
    | CPU 4x | 768 | 27 | 4 | 4 | 0.226 | 0 | 0 | 0 | 0.020 |
    | CPU 6x | 375 | 34 | 30 | 25 | 0.356 | 0 | 0 | 0 | 0.022 |
    | CPU 6x | 412 | 27 | 23 | 19 | 0.312 | 0 | 0 | 0 | 0.036 |
    | CPU 6x | 768 | 27 | 26 | 25 | 0.243 | 0 | 0 | 0 | 0.020 |
    | Slow 4G | 375 | 34 | 16 | 16 | 0.355 | 0 | 0 | 0 | 0.020 |
    | Slow 4G | 412 | 27 | 19 | 19 | 0.312 | 0 | 0 | 0 | 0.036 |
    | Slow 4G | 768 | 27 | 16 | 16 | 0.243 | 0 | 0 | 0 | 0.020 |
    | Total under 896 | | 282 | 152 | 141 | 0.356 | 0 | 0 | 0 | 0.036 |
    | CPU 4x, control | 895 | 18 | 1 | 1 | 0.251 | 0 | 0 | 0 | 0.022 |
    | CPU 4x, control | 896 | 18 | 0 | 0 | 0.022 | 0 | 0 | 0 | 0.022 |
    | CPU 4x, control | 1440 | 18 | 0 | 0 | 0.011 | 0 | 0 | 0 | 0.011 |

    Per page, loads with the menu open before the change, of 27 (About of 48): home 15, Projects 16, project page 17, About 21, Work with me 16, Contact 15, Articles 15, sample article 22, 404 14. After: 0 on every page. About at 375 and 4x: 1 of 10 before in this run (the reviewer saw 5 of 6; it is a race and the rate moves with the machine), 0 of 10 after. Frames sampled: 19,853 before, 174 of them with the menu open; 19,886 after, none. After the change the top of `main` is 73 in every frame of every load at every width.
  - What still shifts after the change, all of it small and none of it the menu.
    - Font swap (review finding 2), unchanged: About 0.020 to 0.022, Contact 0.010 to 0.036 (412), home 0.006 to 0.010, Work with me 0.006. The header's name link is listed as a source in most of these entries with the same top before and after (it is re-set in Space Grotesk); on its own it scores under 0.0005. These entries are the same in the build before the change.
    - New and tiny: in 10 of the 88 loads at 6x CPU (none at 4x, none on slow 4G) the browser painted while the parser was in the middle of the Menu button (icon in, the word "Menu" not yet), so the button grew from 36 to 44px in the next frame. Score 0.0003 to 0.0028; `main` did not exist yet in that frame and nothing else moved. It is the page drawing as it arrives, not a change of state. Not fixed: it would need a fixed button size for a 2px effect.
    - A standard measure for the font shift, not added: preload the two latin font files (`<link rel="preload" as="font" type="font/woff2" crossorigin>`), which makes the swap rarer but does not remove it on a slow connection; the measure that removes it is a fallback `@font-face` with adjusted metrics (`size-adjust`, `ascent-override`), which is more machinery than this change should carry.
  - Behaviour and accessibility, checked on the fixed build at 375: Tab order skip link, name, Menu, then the page (the collapsed links are not tab stops); Enter opens (`aria-expanded="true"`, menu 253px), Tab goes to "Projects", Escape closes and focus returns to the button; Space opens and closes; `aria-controls="site-menu"`; 2px violet ring on every stop; `aria-current="page"` on the active link. At 320, 375, 768 and 895 the page loads with the button shown and the menu collapsed; at 896 and 1440 the button is `display: none` and the nav is a row, as before. Without JavaScript at 375 and 1440: no class on `<html>`, no visible button on any page, five nav links visible and reachable by Tab, seven projects and no filters, two share items. Filters with JavaScript: shown from the start, "All" pressed, Enter on a button filters ("Showing 1 of 7 projects") and writes the query string.
  - Limit: a browser that runs scripts but not module scripts (before 2018) would show the Menu button without a working script. Not handled.
  - Badges (`CredentialCard.astro`). 80px in the regular cards (was 64), 120px in the first card (was 96), and the first card keeps 120px on a phone too (it was 64 there): the card is a single column on a phone and 120px fits a 320px screen with room to spare. Plain `<img>`, `width` and `height` 80 or 120, `object-fit: contain`, no filter, no background, no radius, opacity 1, natural size 400x400. The neutral seal is the same box (80px, icon 35px), so the five cards match.

    | Width | Columns | First card (badge) | Other cards (badge or seal) | Rows |
    |---|---|---|---|---|
    | 320 | 1 | 288 wide, 120px | 80px | five cards stacked |
    | 375 | 1 | 343 wide, 120px | 80px | five cards stacked |
    | 768 | 3 | 466 by 242, 120px beside the text | 80px | charter and DELF B2 both 242 tall; Google, McKinsey and PLIUL all 303 tall |
    | 1440 | 3 | 464 by 242, 120px beside the text | 80px | same two rows, 242 and 303 |

    No hole, no horizontal scroll, every badge and text inside its card at the four widths.
  - Lighthouse 13.6.0, command of `CLAUDE.md`, mobile emulation, one run per page on the Pages-style build: home accessibility 100, layout shift 0.002 (performance 100, best practices 100, SEO 66); About accessibility 100, layout shift 0.000 (performance 99, best practices 100, SEO 66). No failing accessibility audit, no console error, no run warning.
  - Internal links: crawl of the preview from the home, 29 URLs, all 200, all under the base.
  - Not done or uncertain: Chromium only, emulated throttling, no real phone (the owner's hand check). The probe's frame sampling reads layout in each frame, which adds a little work to each load; it does not change what the HTML and CSS decide. Many small layout-shift entries carry Chromium's `hadRecentInput` flag in these emulated loads; they were all counted anyway.
  - Final state: variables cleared, preview stopped, private build folders removed, no `.playwright-mcp/`, default build in `dist/` (canonical `http://localhost:4321/`).
    - `npm run build` (defaults, exit 0):
      ```
      16:18:04 [build] ✓ Completed in 710ms.
      16:18:04 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
      16:18:04 [build] 15 page(s) built in 1.40s
      16:18:04 [build] Complete!
      ```
    - `npx astro check` (exit 0):
      ```
      Result (72 files):
      - 0 errors
      - 0 warnings
      - 0 hints
      ```
- [2026-11-29] Owner decisions after Part 8 applied (local only, not committed, not deployed, not reviewed).
  - "All projects" on Articles: the link (`articlePages.index.elsewhere`) is now the last element of the page in both states, under the article list and under "Articles are coming soon" (`src/pages/articles/index.astro`). Empty state checked with a temporary build without the sample article (file moved out and back, same SHA-256).
  - Sample article on the home: `getLatestArticles` no longer leaves out `placeholder: true`; the draft rule stays in `getArticles`. The home shows "Latest articles" with the sample card and its "Sample" badge (the card already carried it). The block goes away with the article at the release.
  - Credentials: the three badges render as plain `<img>` through `withBase`, with `width`, `height` and the `imageAlt` of the data, in the same box as before (64px; 96px in the wide first card) with `object-fit: contain`. Computed in Chromium: no filter, blend mode normal, no background, no radius, opacity 1; natural size 400x400 shown square, so nothing is cropped. DELF B2 and PLIUL keep the neutral seal. Review finding 3: the `imageAlt = ''` default is gone; the card reads `item.image` and `item.imageAlt`, which the type ties together. The "Verify" links open in the same tab, like every other external link of the site, and are named "Verify" plus the credential name.
  - Shared article image: `socialCover(article)` in `src/lib/articles.ts` returns the cover and `coverAlt`, and `BaseLayout.astro` takes them as an optional `image` prop for `og:image`, `og:image:alt`, `twitter:image` and `twitter:image:alt` (absolute URL under the site and the base). Rule: the cover is used unless it is a stand-in image (path under `PLACEHOLDER_IMAGES`) or an SVG, which social platforms do not render; in those two cases the page keeps the site image. So the sample article keeps the site image. For a cover, `og:image:type`, width and height are not written: the size of the file is not known to the layout, and a wrong size is worse than none. The site image keeps its three (PNG, 1200, 630).
  - Approved strings: `BaseLayout.astro` reads `site.skipLink` and `socialImageAlt`; `SiteHeader.astro` reads `site.menuLabel`. Neither string is typed in a component any more.
  - Review finding 8 (faint scroll cue): fixed in `src/styles/prose.css`. The shade is the ink color at 35% over 20px (was 22% over 12px); still no new color. At 320 the right edge of the sample table shows it before any scrolling, and the left edge after.
  - Review finding 12 (role breaking at its hyphen): not fixed. `text-wrap: balance` was tried in the browser and still breaks "VP Product, Cross-" / "Border Payments"; CSS has no way to forbid the break after a written hyphen short of `nowrap` on the whole line, which would overflow the card. The fix that works is markup (each word of the role in a no-wrap span, text unchanged); not done because it is more than a small CSS change.
  - Checks, on a Pages-style build (`SITE_URL` and `BASE_PATH` set from PowerShell) in a private output folder, served by `astro preview`; Chromium only.

    | Check | Result |
    |---|---|
    | Internal `href` and `src` of the built HTML | 15 pages, 214 references, all under the base, all present |
    | Crawl of the preview | 14 pages, 29 internal URLs, all 200 |
    | Badge files, build against `public/images/credentials/` (SHA-256), and as served | identical: `cfa-charter.png` 0d2de4b1…a260, `google-advanced-data-analytics.png` 8ae99be3…ff29, `mckinsey-forward.png` d55985b6…9f0c |
    | The three "Verify" hrefs in the built HTML | equal the owner's three URLs character for character, in the order CFA, Google, McKinsey (the CFA one keeps its `#acc.45ckjYie`) |
    | Accessible names | "Verify Chartered Financial Analyst (CFA Charter)", "Verify Google Advanced Data Analytics Professional Certificate", "Verify McKinsey.org Forward Program" |
    | "Verify" contrast and focus | `#1F6FD4` on white (4.90), underlined; 2px violet ring on keyboard focus (7.21 on white); 58 by 34px at the smallest |
    | Home | "Latest articles", the sample card, its "Sample" badge, "All articles" |
    | Articles | "All projects" under the list; with no article, under "Articles are coming soon" (and the home has no articles block) |
    | Social tags, home and sample article | site image, PNG 1200 by 630, alt "José Luis Cruz Balderas, CFA. I build the tools finance runs on." |
    | Social tags, temporary article with a temporary PNG cover (both removed after) | `og:image` and `twitter:image` are `https://jluiscb100.github.io/portfolio/images/articles/temp-check/cover.png`; both alts are its `coverAlt`; no type, width or height |
    | Home, About, Articles, sample article at 320, 375, 768, 1440 | 16 loads, status 200, no horizontal scroll, one `h1`, no broken image |
    | Credentials grid | 320 and 375: one column, five cards. 768 and 1440: the charter card two columns wide beside DELF B2, then Google, McKinsey and PLIUL in one row of equal height; no hole. Badges 64px (96px in the wide card), seals 64px |

  - Lighthouse 13.6.0, command of `CLAUDE.md`, mobile emulation, two runs per page on the Pages-style build. Accessibility 100 on the home and on About in both runs (target 95). Best practices 100, SEO 66 (only "Page is blocked from indexing" fails), no console error. Performance was 91 and 91 on the home, 94 and 79 on About, and every run carried the warning "The tested device appears to have a slower CPU than Lighthouse expects" (blocking time 280 to 390 ms; earlier runs today gave 100). One thing to look at, not explained: the second About run reported a layout shift of 0.275 on `main` with no cause listed; the first run reported 0. My guess, not proven: on a slow device the page paints before the header script hides the open mobile menu, so the content jumps up once. That script is older than this change.
  - Not done or uncertain: finding 12 (above). The badge size is unchanged from the placeholder design; at 64px the small text inside the Google and CFA badges cannot be read, the alt text and the card name carry it. The comment on `articlePages.index.elsewhere` in `src/site.config.ts` still says the link is not visible while the sample is listed (content-editor's file). The temporary check removed `public/images/articles/`, which it had created; if an empty folder of that name existed before, it is gone (nothing tracked). Firefox and WebKit were not run.
  - Final state: variables cleared, preview stopped, private output folders removed, no `.playwright-mcp/`, default build in `dist/` (canonical `http://localhost:4321/`).
    - `npm run build` (defaults, exit 0):
      ```
      14:16:37 [build] ✓ Completed in 2.68s.
      14:16:37 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
      14:16:37 [build] 15 page(s) built in 5.39s
      14:16:37 [build] Complete!
      ```
    - `npx astro check` (exit 0):
      ```
      Result (72 files):
      - 0 errors
      - 0 warnings
      - 0 hints
      ```
- [2026-11-29] Part 8 (visual and quality pass) built, with the owner's decisions after Part 7 (local only, not committed, not deployed, not reviewed).
  - Owner's decisions.
    - Testimonials: the relationship is a small outlined label on the same line as the date ("May 2024" then "Same team"), in `TestimonialCard.astro`. No sentence line is left.
    - Sample article. New `SampleBadge.astro` (text from `articlePages.sample.badge`): the alert pair, a dashed outline and square corners, no dot, so it does not read as a status badge. It sits beside the category on the article card and on the article page. `Notice.astro` gained a `tone` prop; the article page shows `articlePages.sample.notice` in the alert tone right under the first "All articles" link and before the title, only for an article with `placeholder: true`.
    - Home: `getLatestArticles(limit)` in `src/lib/articles.ts` leaves out an article with `placeholder: true`; `LatestArticles.astro` uses it. With only the sample present the home has no articles section. The Articles index still lists everything through `getArticles()`, and its empty state reads the link from `articlePages.index.elsewhere`.
    - Credentials: new `CredentialCard.astro` and `CredentialGrid.astro`, from `about.credentials`. One column on a phone, two from 480px, three from 768px. The first entry of the data is a wider card (two columns, badge beside the text, larger name); this follows the order of the data, not the name. With five entries the grid closes exactly (2+1, then 3). A badge image is fitted in a fixed box (64px, 96px in the first card) with `object-fit: contain`, `width`, `height` and its `imageAlt`; without an image the box holds a neutral seal drawn here (gray on the soft line color, `aria-hidden`). "Verify" (`verifyLabel`) renders only with `verifyUrl`, with the accessible name "Verify" plus the credential name. `EntryList` lost its unused `leadFirst` option.
    - Image state checked with temporary data (three temporary images, wide, square and tall, and two temporary links), then removed: the three were contained and not cropped, the two links were named "Verify Chartered Financial Analyst (CFA Charter)" and "Verify Google Advanced Data Analytics Professional Certificate". `src/copy/about.ts` is byte for byte what it was (same SHA-256 before and after); `public/images/credentials/` does not exist again.
  - Carried review items.
    - Finding 12, social preview. `BaseLayout.astro` writes on every page: `og:site_name`, `og:type`, `og:title`, `og:description`, `og:url` (the canonical URL; not on the 404, which has none), `og:image` (absolute, under the site and the base), `og:image:type`, width 1200, height 630, `og:image:alt`, and the `twitter:` card (`summary_large_image`), title, description, image and alt. An article passes its date: type `article`, its own title without the site name, its summary, and `article:published_time`. Other pages use the full page title.
    - The image is `public/images/social/preview.png`, 1200x630 PNG: headline, subline and name with CFA on the page background, and one gradient panel on the right with the monogram of the favicon. Palette only, no photo, no logo of anyone else. Its source is `src/lib/social-preview.html` (not served: only `src/pages/` is, and `dist/` has no such file). It was rendered once with the installed headless Chrome, command at the top of that file; the fonts are the site's self-hosted variable fonts read from `node_modules`, so Space Grotesk and Inter are the real ones. `sharp` was not needed. The three texts in the source are copies of `site.name`, `site.headline` and `site.subline`: when one changes, the file must be edited and rendered again.
    - Finding 4: the article page has "All articles" again after the share row; the one at the top stays.
    - Finding 5: `hidden` moved from the copy button to its list item. Without JavaScript the share list has two items (checked in the three engines).
    - Finding 6: `.prose .table-scroll` does the scrolling; the table is a table again (`display: table`). The wrapper gets the site's focus ring (2px violet). Cue, CSS only: a soft shade on the side that has more to show, which goes away at each end (four background layers; the shade is the ink color at 22% through `color-mix`, no new color). At 320 the sample table scrolls 60px with the arrow keys in the three engines.
    - Finding 13: not fixed. `text-wrap: wrap` and `balance` were tried on the quotes: both leave a single word on the last line of two quotes ("guy." and "team."), which is worse than the two words `pretty` leaves. `pretty` stays.
  - Sweep, nine page types (home, projects index, Portfolio Optimizer page, About, Work with me, Contact, Articles index, sample article, 404) on a Pages-style build served from a private folder.

    | Check | Result |
    |---|---|
    | 320, 375, 768, 1024, 1440 in Chromium, Firefox and WebKit (45 loads each) | status as expected, no horizontal page scroll, one `h1`, no broken image, no console error, no failed request |
    | Keyboard, Chromium and Firefox, 1440 and 375 | every stop in reading order, every stop with a visible 2px ring; skip link first |
    | Mobile menu | closed at start, Enter opens (`aria-expanded` true, five links, 51px tall), Tab goes to "Projects", Escape closes and focus returns to the button |
    | Filters | Enter and Space press a button; "Showing 2 of 7 projects" in the `role="status"` line; the query string follows |
    | Copy link | "Link copied" on the button and in the status line, focus stays, resets after 2.5s; the clipboard holds the canonical URL (read back in Chromium and Firefox) |
    | Without JavaScript | nav visible, no menu button, no filters, seven projects, two share items |
    | Heading order | no skipped level on any page |
    | Landmarks | one header, one `nav` ("Main"), one `main`, one footer per page; every labelled section has a name |
    | Titles and descriptions | nine different titles, nine different descriptions, 38 to 151 characters; `lang="en"` everywhere |
    | Text contrast | every pair at 4.5 or more. Lowest: `#B45309` on `#FDF3E7` 4.58 (sample badge and notice), `#1F6FD4` on `#FBFAFC` 4.71 (links), white on `#1F6FD4` 4.90 (blue door) |
    | UI and focus contrast | focus ring 6.93 on the background, 7.21 on white, white ring on the doors 7.21 and 4.90. The Menu button border was `#E4E1EC` on white (1.29): now `#6B6878` (5.42), like the filter buttons. Card and chip borders (1.29) are decoration around text, not the only sign of a control |
    | Touch targets | all at least 24px after three fixes: `.arrow-link` is an inline block (26px), the testimonial profile link has a 24px minimum, the 404 link is an inline block. Links inside a sentence are exempt |
    | Reduced motion | the four transitions (project card, article card, door link, channel link) are off under `prefers-reduced-motion`; nothing else moves |
    | Text at 200% (root size doubled) at 1440 | no horizontal scroll, nothing cut. One fix: a long credential name ran 7px out of its card; names now break inside it. `body` got `overflow-wrap: break-word` |
    | Layout shift | every `img` written by a component has `width` and `height`; fonts load with `font-display: swap`. Lighthouse CLS 0 to 0.002 |

    Images and their alt text: profile photo on home and About ("José Luis Cruz Balderas smiling, in a blue blazer, by a marina."); the four recommenders' photos (alt is the person's name); the sample cover on the Articles card and on the article ("Placeholder cover: an image frame on a light background."); the sample figure in the article body ("Placeholder figure: an image frame on a light background."). Icons are inline SVG with `aria-hidden`. No image without `alt`.
  - Lighthouse 13.6.0, default mobile emulation, headless Chrome, one run, on the private Pages-style build (no console error on any of the four runs).

    | Page | Performance | Accessibility | Best practices | SEO |
    |---|---|---|---|---|
    | Home | 100 | 100 | 100 | 66 |
    | Project page (`/projects/portfolio-optimizer/`) | 100 | 100 | 100 | 63 |
    | About | 100 | 100 | 100 | 66 |
    | Sample article | 99 | 100 | 100 | 66 |

    Failing audits: "Page is blocked from indexing" on the four (the `noindex` tag, wanted until the release). No accessibility audit fails. The Part 8 test (accessibility at least 95 on home and project page) passes.
  - Other engines. The owner's instruction to skip the Firefox and WebKit installs and the cross-engine sweep reached me after both were done: Playwright's Firefox and WebKit were already in the Playwright cache (outside the project; nothing in the project changed) and had run the same sweep. Nothing was running when the instruction arrived, so there was nothing to stop; the two browsers are still in the cache and were not removed. What follows is what that run showed. It does not replace the hand tests: Firefox, Safari, a phone and a screen reader are tested by hand (list below).
    - Firefox: same as Chromium on every check above.
    - WebKit (the Windows build Playwright ships, not Safari): layout, menu, filters, copy link, table and code block scrolling by keyboard and the favicon links all pass. Two things it could not show. (1) Tab reached only buttons, the table and the code block: Safari skips links by default and the key that includes them did not work in this build, so link focus order in Safari is unverified. (2) Headings and bold text came out in a light weight: this build does not apply the weight axis of the variable fonts. I believe it is the Windows build and not Safari, but it must be seen on a real iPhone or Mac.
    - SVG favicon fallback: both `link` tags resolve (PNG 96x96 and SVG) in the three engines; which one a browser picks was not observed.
  - Not covered here; for the owner to check by hand.
    - Firefox on the desktop: home, projects index, About and the sample article at a narrow and a wide window, no sideways page scroll; Tab from the top of the home to the footer, every stop shows the violet ring; narrow the window, open the menu with Enter and close it with Escape; filter the projects with the keyboard; Copy link on the sample article says "Link copied"; Tab to the sample table in a narrow window and scroll it with the arrow keys; the favicon shows in the tab.
    - iPhone, Safari: headings and buttons are bold (Space Grotesk, Inter); the favicon shows in the tab; the menu opens and closes; the doors and the filter buttons are easy to tap; the sample table scrolls sideways with a finger and the page does not.
    - Android, Chrome: the same five things.
    - Either phone: rotate to landscape on the home and About; set the system text size to large and read About.
    - Safari on a Mac if available: Option+Tab through the home; every link shows the violet ring.
    - Screen reader (VoiceOver or NVDA), home, About and the sample article: the page title is read; headings list in order; the menu button says collapsed or expanded; a status badge and the "Sample" badge are read with their card; each recommendation link says "LinkedIn profile" and the name; the table is announced as "Table" with its column headers; "Link copied" is spoken after Copy link.
    - Share a page link in a LinkedIn draft or a chat once deployed: the card shows the image, the title and the description.
  - Final state.
    - `npm run build` (defaults, exit 0):
      ```
      12:49:57   ├─ /articles/sample-article/index.html (+6ms)
      12:49:57   ├─ /articles/index.html (+7ms)
      12:49:57 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
      12:49:57 [build] 15 page(s) built in 1.48s
      12:49:57 [build] Complete!
      ```
    - `npx astro check` (exit 0):
      ```
      Result (72 files):
      - 0 errors
      - 0 warnings
      - 0 hints
      ```
    - Pages build from PowerShell (`SITE_URL`, `BASE_PATH=/portfolio/`, exit 0, 15 pages), variables cleared, then the default build above, which is what `dist/` holds.
    - Both builds, by script: 207 internal references, all under the base and all present; `og:image` present in each; 0 `#placeholder`; "lorem" only in `articles/index.html` and `articles/sample-article/index.html`; no articles section on the home; no local path; no em or en dash; palette only.
    - Servers stopped, private build folders removed, temporary data and images removed, no `.playwright-mcp/`.
  - Strings that did not exist. The alt text of the social image is built from two approved strings (`site.name` and `site.headline`): "José Luis Cruz Balderas, CFA. I build the tools finance runs on." A string of its own in `site.config.ts` would be cleaner. "Skip to content" and the Menu button label are still written in the components, as before.
  - For others.
    - devops or content-editor: an image in a Markdown body has no `width` and `height` (the sample figure), so a tall real figure can shift the text while it loads.
    - content-editor: the region label "Table" is the same for every table (devops noted it).
  - Open or uncertain.
    - Text at 200% on a 320px screen (beyond what WCAG asks, which is 200% at 1280 or reflow at 320) scrolls sideways on five pages: the `h1` and the status badges do not wrap. Not fixed.
    - The social image was judged by eye at full size only, not as LinkedIn or X crop it.
    - `src/lib/social-preview.html` is a source file among the helpers; say if it should live elsewhere.
    - The neutral seal is the same on the five cards until the badges arrive; the DELF and PLIUL cards keep it for good.
- [2026-11-29] About finished after the copy approval (testimonials with photos, Honors) and Part 7 (Articles) built (local only, not committed, not deployed, not reviewed).
  - About.
    - Testimonials: `Testimonials.astro` is the section (heading, note and source link from `about.testimonials`) and the new `TestimonialCard.astro` is one card: `figure` with a `blockquote` and a `figcaption`. The quote is the data string untouched; the quotation marks are CSS (`::before`, `::after`), no `text-transform`, no truncation. The photo is a plain `img` of the file through `withBase`, with `width`, `height`, `alt` and lazy loading from the data, shown at 64 by 64 with `border-radius: 50%` and nothing else (no `object-fit`, no filter, no blend mode). Under the quote: the `note` when present, then photo, name and role, then the relationship and the date, then the link to `profileUrl` with the text `profileLabel`. The link is named by its own text plus the name through `aria-labelledby` ("LinkedIn profile Fernando Garcia"), so no new string was needed. One column on a phone, two by two from a content column of about 38rem (768 and up); the person block sits at the bottom of each card, so rows line up with quotes of different lengths. The `lang` error of `astro check` is gone.
    - Relationship line: shown on all four cards. It adds how the person knows him for three of them (the roles of Fernando Garcia and Ana Laura Martínez name no company). For Agustin Gandara it repeats the role ("Direct manager at dLocal" / "Managed Luis directly"). Hiding it for one card needs the data to say so; `relationship` is a required field, and a rule in the component that guesses from the wording would be a hack. If `relationship` becomes optional and his is removed, the component needs one condition.
    - Honors: new section after "Licenses and certifications" and before the recommendations, with `EntryList` (name, issuer, date, note).
    - Review critique of About, by layout only. (1) Skills are three rows (label on the left, skills on the right, hairlines between): tools keep their icon chips, every other skill is plain text separated by commas drawn in CSS. Eighteen chips instead of thirty-one, and the block reads as a short table. (2) `EntryList` has a `leadFirst` option, used only for certifications: the first entry (the CFA charter) is set in 28px with its issuer in 18px. This follows the order of the data and the name on the site; it can be switched off by removing one attribute in `about.astro`.
    - Review finding 14: `src/lib/projects.ts` imports `PLACEHOLDER_IMAGES` from `src/site.config.ts`.
    - Review finding 17: the two arrow paths live in the new `Arrow.astro` (used by `DoorLink`, `ChannelLink` and `TestimonialCard`); `DoorPanel`'s prop `id` is now `door`; `rel="noopener"` removed from `DoorLink` and from the testimonial links (they do not open a new tab). `ChannelLink` keeps `rel="me noopener"`.
    - Review finding 10 (Contact at 1440): not changed. Three cards in a row under the heading would break the email address inside each card; the two columns stay.
    - Review finding 12 (Work with me at 768): tried a two-column card (problem left, "What you get" and "How we work" right). The page was 7% shorter (2191px against 2365px) and each card had an empty lower-left corner, so it was reverted. `AreaCard.astro` is unchanged.
  - Part 7.
    - Helpers: `src/lib/articles.ts` (`getArticles()`: newest first, a `draft: true` entry only when `import.meta.env.DEV`; `articlePath()`; `dateParts()` for `<time>`), `src/lib/readingTime.ts` (`readingMinutes()`: words with a letter or a digit, 200 per minute, rounded up, at least 1), `src/lib/canonical.ts` (`canonicalUrl()`, used by `BaseLayout` and by the share links). The index, the article route and the home's `LatestArticles` all read through `getArticles()`.
    - `/articles/`: title and meta description from `articlePages.index.meta`, `h1` from `heading`. With no published article: the approved line `articlePages.index.empty` in the calm notice of the project pages (a line between two hairlines with the outlined violet dot, 44rem wide), and under it the approved "All projects" link (`home.inConstruction.cta`), so the page leads somewhere. The link is my addition and is one element to remove. With articles: `ArticleGrid` of `ArticleCard`s (cover 16:9 through `Cover`, category, title as `h2`, summary, date), newest first.
    - `/articles/<id>/`: back link, `ArticleHeader` (category above the `h1`, then date in `<time datetime>`, author from `articlePages.page.author`, reading time), cover with `coverAlt`, body through `Prose` (one column), then a footer with the `originalPublication` line, `TagList` (chips under the heading from config) and `ShareLinks`. One centered reading column of 42rem (about 75 characters a line at 18px). Title and meta description from the entry.
    - Share: two plain links, `https://www.linkedin.com/sharing/share-offsite/?url=<canonical>` and `https://x.com/intent/post?url=<canonical>&text=<title>`, same tab, no script from another site, no tracking parameter. "Copy link" is a `button` with `hidden` in the markup; the script shows it only when the Clipboard API exists, copies the canonical URL, changes the label to `copied` for 2.5 seconds and writes the same text into a visually hidden `role="status"` paragraph. Without JavaScript the button stays hidden and the two links remain.
    - `PlaceholderNotice.astro` became `Notice.astro` (takes the text as a prop), shared by the project pages and the empty Articles page. New components: `Arrow`, `TestimonialCard`, `Notice`, `ArticleGrid`, `ArticleHeader`, `TagList`, `ShareLinks`. Rewritten: `Testimonials`, `SkillGroup`, `ArticleCard`, `LatestArticles`.
    - The article page shows the cover and the inline image even when they are stand-ins from `/images/placeholders/`: the only article that uses them is the draft, which exists to test the template and is never built.
  - Iteration after the first screenshots: (1) the testimonial caption had five short lines squeezed beside the photo; now name and role sit beside the photo and the relationship and date go below, full width; (2) the skills used a dot separator that ended up hanging at line ends; replaced by commas; (3) the article column went from 44rem to 42rem (a line was about 78 characters); (4) the empty Articles line ran across the full 72rem; narrowed to 44rem and given the link; (5) the Work with me tablet layout was tried and reverted (above).
  - `npm run build` (defaults, exit 0, final state of `dist/`):
    ```
    11:58:06   ├─ /404.html (+11ms)
    11:58:06   ├─ /about/index.html (+8ms)
    11:58:06   ├─ /articles/index.html (+6ms)
    11:58:06   ├─ /contact/index.html (+5ms)
    11:58:06   ├─ /projects/portfolio-optimizer/index.html (+4ms)
    11:58:06   ├─ /projects/three-statement-model/index.html (+3ms)
    11:58:06   ├─ /projects/credit-portfolio-analytics/index.html (+4ms)
    11:58:06   ├─ /projects/prelegal/index.html (+3ms)
    11:58:06   ├─ /projects/reto-financiero/index.html (+3ms)
    11:58:06   ├─ /projects/trading-workstation/index.html (+3ms)
    11:58:06   ├─ /projects/debt-markets/index.html (+2ms)
    11:58:06   ├─ /projects/index.html (+7ms)
    11:58:06   ├─ /work-with-me/index.html (+5ms)
    11:58:06   ├─ /index.html (+6ms)
    11:58:06 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    11:58:06 [build] 14 page(s) built in 1.40s
    11:58:06 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (69 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Pages build from PowerShell (`SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`), exit 0, 14 pages. A script over every `href` and `src` of the built HTML: 177 internal links and assets, all under `/portfolio/` and all present in `dist/`; 0 broken. External targets: the owner's LinkedIn and GitHub, the four recommenders' LinkedIn profiles, the mailto and the canonicals. The same check on the default build: 177, 0 broken. Variables cleared afterwards; `dist/` is a default build.
  - Search of `dist/` (HTML, CSS, JS, XML, text, SVG), both builds: 0 "lorem" in any case, 0 `#placeholder`, 0 "placeholder-article", 0 em or en dashes; `dist/articles/` holds only `index.html`. The four files in `dist/images/testimonials/` have the same SHA-256 as the ones in `public/images/testimonials/` (first 16 hex digits: agustin-gandara `75b04ecde5fd8702`, ana-laura-martinez `0c8122d97ea8001f`, fernando-garcia `469d1c9ba1b85b6c`, laura-smart `7a2123c83804eacf`).
  - Draft in development (`astro dev` on a spare port, stopped afterwards), Chromium at 320, 375, 768 and 1440: the article, the index and the home (which lists the draft under "Latest articles") load with status 200, no horizontal scroll, nothing past the right edge, one `h1`. Table: `tabular-nums`, columns computed left, right, right, right; at 320 it is 273px wide with 348px of content and scrolls inside itself (`overflow-x: auto`), and Chromium puts it in the keyboard order when it scrolls. Inline image, lists, quote, inline code and both links render; the internal link goes to `/projects/`. Headings: `h1`, body `h2`/`h3`, then "Tags" and "Share" as `h2`. Keyboard order: skip link, header, back link, the two body links, LinkedIn, X, Copy link, footer; every stop shows the 2px violet ring. Copy link, by click and by Enter: the clipboard held the canonical URL, the label and the status paragraph read "Link copied" and both reset after 2.5 seconds. The served markup carries `hidden` on the button. In development the canonical (and so the share links) is `http://localhost:4321/...` whatever the port, as on every page.
  - Temporary published article (created, built with the Pages variables, viewed in a preview started with the same variables, removed): share links `...share-offsite/?url=https%3A%2F%2Fjluiscb100.github.io%2Fportfolio%2Farticles%2Ftemp-check-article%2F` and `https://x.com/intent/post?url=<the same>&text=Temporary+check+article`; canonical and the button's URL the same address; its body link rewritten to `/portfolio/projects/`; the index showed one card linking to `/portfolio/articles/temp-check-article/`; the home showed "Latest articles" with that card; the sitemap listed 14 URLs including the index and the article. The draft was in none of them.
  - Preview of the final Pages build, Chromium at 320, 375, 768 and 1440, on About, Articles, home, Contact, Work with me and a project page (24 loads): all 200, `scrollWidth` equal to the viewport, no element past the right edge, one `h1`, no broken image. About: four photos, each 64 by 64 with `border-radius: 50%`, natural size 400 by 400, `object-fit` at its default, `filter: none`, `mix-blend-mode: normal`. The four quotes in the page equal the data strings. Link names: "LinkedIn profile" plus each name. Home: no articles section. Focus ring on the new links: 2px solid violet.
  - Contrast: no new color pair. The new text uses pairs already measured in the Part 6 review (ink and secondary text on white and on the background, violet on white for the category, the link blue); they were not measured again.
  - Not done or not verified: Firefox, Safari, a real phone and a screen reader (Part 8), so the copy announcement was checked in the DOM, not heard; the article at 768 was measured, not looked at; a scrolling table has no `tabindex` of its own (the Markdown plugin gives one to `pre` only; devops); the share links were not followed to LinkedIn or X; a draft has no visible "Draft" mark in development (there is no string for it); no social preview tags (Part 8).
  - For content-editor or the owner: the redundant relationship line of one card (above); the "All projects" link on the empty Articles page; the commas between skills.
- [2026-11-29] Owner decisions on the project pages applied, and Part 6 (About, Work with me, Contact) built (local only, not committed, not deployed, not reviewed; the Part 6 copy still waits for the owner).
  - Project pages, owner decisions.
    - Lorem ipsum hidden. For an entry with `placeholder: true` the page shows the header (status, domain, title, summary, tools), the line from `projectPages.page.placeholder`, the closing panels and the back link. No question, no body, no data note. An entry without the flag renders the full template. `PlaceholderNotice.astro` now reads the config string and is a calm line between two hairlines with the outlined dot of the "In construction" badge, in ink on the page background; the alert colors, the warning icon and the typed "Placeholder content" are gone.
    - The question is the lead line right under the `h1` (heading font, medium weight, ink), before the summary; only for non-placeholder entries. The body has three `h2` sections.
    - Brand logos: every icon on an action button is ink at rest and white on the violet hover fill; the label stays violet at rest. One rule in `ProjectActions.astro`, so the neutral glyphs (app window, spreadsheet) follow the same two states.
    - Covers: new helper `coverOf()` in `src/lib/projects.ts` returns a cover only when it is not under `/images/placeholders/`. `ProjectCard`, `ProjectHeader` and `FeaturedProject` all use it, so cards show a cover once a real screenshot exists (seen with a temporary project) and nobody shows the placeholder image. The home's featured card dropped the placeholder cover: without a cover it puts the badge, title and summary on the left and the tools and button on the right.
    - Header without a cover (review finding 6): from 1024px the title (and question) sit on the left and the summary, tools and buttons on the right, so the header spans the page. With a cover the text sits beside the image as before.
    - Filter count: "Showing 3 of 7 projects" from `projectPages.index.count` (`one` when the total is 1, `other` otherwise); the script still updates only the shown number. The line stays `role="status"` in tabular figures.
    - `prose.css`: the three `!important` overrides and the `pre span` rule are gone; `pre` is ink on a white card with a line border, `pre code` has no chip background.
    - Review finding 7: `streamlitIcon` is exported from `toolIcons.ts`, so `actionIcons.ts` no longer needs the `&& toolIcons.streamlit` guard; the door panel and its pill link are now two components (`DoorPanel`, `DoorLink`) used by the home doors, the closing of a project page, the CV block and the Work with me call to action, so there is one copy of the signature element; the `coverAlt = ''` defaults are gone (one non-null assertion in `coverOf()`, where the schema guarantees the value).
  - Part 6, pages: `src/pages/about.astro`, `src/pages/work-with-me.astro`, `src/pages/contact.astro`. Title and meta description from each copy file's `meta`. All copy comes from `src/copy/`; no copy is typed in a page or component.
  - New components: `DoorPanel`, `DoorLink`, `Chip` (`ToolIcon` is now a `Chip` with an icon), `PageHeader` (the projects index uses it too), `PageSection`, `SkillGroup`, `LanguageList`, `EntryList`, `Testimonials`, `AreaCard`, `ChannelLink`. Changed helper: `resolveHref()` in `src/lib/links.ts` puts only root-relative paths under the base and leaves everything else as it is, so a `mailto:` link from the copy works.
  - Design decisions.
    - About reuses the layout of a project page: each `h2` under a short violet bar, in a left column from 1024px with the content beside it. The story comes first and is the longest block (18px, column of 44rem at most); the photo sits under the "My story" heading. Skills are three groups of chips, tools with their icon first and the rest as plain chips, no levels. Languages are a short grid (name, level). Education and certifications are rows separated by hairlines with the date on the right in tabular figures (under the title on a phone). The CV block closes the page as a violet door panel with one white pill; the link carries `data-placeholder` while the CV is the placeholder PDF.
    - Testimonials: `Testimonials.astro` exists and renders only when `about.testimonials.items` is not empty. Today it renders nothing, no heading. It has never been seen with data.
    - Work with me: three neutral cards side by side from 1024px. The cards share their rows (CSS subgrid), so "The typical problem", "What you get" and "How we work" start at the same height in all three and can be read across. Below 1024px the cards stack. The call to action is a blue door panel with the "Email me" pill.
    - Contact: heading and paragraphs on the left, the three channels on the right as large card links (111px high), label above the address, an arrow (diagonal for the two external ones). An address wraps after a slash or before the @, not in the middle of a name. No icons: the icon set has no LinkedIn mark and three channels with two marks looked uneven. No form.
    - One gradient surface per page (the header bar), one solid panel on About and one on Work with me, none on Contact. No aqua on the three pages.
  - Iteration after the first screenshots: (1) on a phone the LinkedIn address broke in the middle of the name, so addresses now break after "/" and before "@"; (2) the channel label and address had no space between them in the markup, so the link name read "Emailjoseluis..."; a space was added; (3) the first full-page captures at 375 were cut at the right by the capture itself (the layout measured correct); the saved captures were retaken without a scrollbar.
  - `npm run build` (defaults, exit 0, final state of `dist/`):
    ```
    10:59:34   ├─ /404.html (+15ms)
    10:59:34   ├─ /about/index.html (+10ms)
    10:59:34   ├─ /contact/index.html (+7ms)
    10:59:34   ├─ /projects/portfolio-optimizer/index.html (+6ms)
    10:59:34   ├─ /projects/three-statement-model/index.html (+6ms)
    10:59:34   ├─ /projects/credit-portfolio-analytics/index.html (+4ms)
    10:59:34   ├─ /projects/prelegal/index.html (+3ms)
    10:59:34   ├─ /projects/reto-financiero/index.html (+4ms)
    10:59:34   ├─ /projects/trading-workstation/index.html (+3ms)
    10:59:34   ├─ /projects/debt-markets/index.html (+4ms)
    10:59:34   ├─ /projects/index.html (+12ms)
    10:59:35   ├─ /work-with-me/index.html (+10ms)
    10:59:35   ├─ /index.html
    10:59:35 [WARN] [content] The collection "articles" does not exist or is empty. Please check your content config file for errors.
    10:59:35 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    10:59:35 [build] 13 page(s) built in 1.46s
    10:59:35 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (58 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Pages build (PowerShell, `SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, exit 0, `13 page(s) built`, env vars cleared, default build left in `dist/`), read by script across the 13 HTML files.
    - Internal link check: 20 distinct `href` and `src` values under `/portfolio/`, each looked up in `dist/`. One is missing: `/portfolio/articles/` (the nav link on every page; Part 7). `/about/`, `/work-with-me/`, `/contact/` and the CV PDF all exist, so the home doors, the closing panels and the rest of the nav resolve. No `href` or `src` outside the base; the others are `#main`, the canonicals, the mailto, LinkedIn and GitHub.
    - Sitemap: 12 URLs, the nine from before plus `/portfolio/about/`, `/portfolio/contact/` and `/portfolio/work-with-me/`.
    - 0 occurrences of "Lorem" (any case) and 0 of `#placeholder` in the HTML, CSS, JS, XML and text files of `dist/`. 0 "Placeholder content". 0 inline `style` attributes. Colors in the built CSS: the 13 palette values plus `#0000`. One `!important` left, the `[hidden]` rule in `global.css`.
  - Browser (Playwright, Chromium, preview of the `/portfolio/` build, with a temporary non-placeholder project: `live`, question, four real links, data note, a real cover with alt text, a body with a link, inline code, a code block and a table).
    - About, Work with me, Contact, a placeholder project page, the full template, the home and the index at 320, 375, 768 and 1440 (28 loads): all 200, no horizontal scroll, no element past the right edge, one `h1` each, no empty `section`, `ul`, `h2`, `h3` or `p` in `main`, 0 failed requests. The window had a classic scrollbar, so the layout widths were 305, 360, 753 and 1425.
    - Headings. About: `h1` About; `h2` My story, Skills (`h3` per group), Languages, Education (`h3` per school), Licenses and certifications (`h3` per item), CV. Work with me: `h1`; one `h2` per area with three `h3` labels; `h2` for the call to action. Contact: `h1` only. Placeholder project: `h1`, then the two closing `h2`. Full template: `h1`; `h2` How it works, What it shows, Limits and next steps, Data note, and the two closing questions.
    - Placeholder page: no question, no body, no data note; "Showing 8 of 8 projects" and, after pressing Credit, "Showing 2 of 8 projects" on the index (eight with the temporary project).
    - Full template: the question under the title; cover `src` under the base with its alt text; the cover also on the temporary project's card and on no other card; `<pre tabindex="0"><code class="language-python">` drawn ink on white; table cells compute `tabular-nums`; the body link is under the base.
    - Logo states, computed on the four action buttons: at rest label `#820AD1` and icon `#1A1A24` on `#FFFFFF` (7.21 and 17.25); on hover label and icon `#FFFFFF` on `#820AD1` (7.21 both). Hover and keyboard focus on "View code" seen in screenshots.
    - Contrast, computed from rendered colors for every text node in `main` of the five pages: ink on background 16.58; ink on white 17.25; secondary on background 5.21; secondary on white 5.42; link blue on background 4.71; violet on background 6.93; white on violet and violet on white 7.21; white on `#1F6FD4` and `#1F6FD4` on white 4.90; ink on aqua (Live badge) 5.35; ink on `#F0EEF5` 15.00. Lowest is 4.71. The notice's dot and the channel arrows are violet shapes (6.93 and 7.21).
    - Keyboard at 1440, stops inside `main`: About 2 (See the projects, Download CV), Work with me 1 (Email me), Contact 3 (the channels), placeholder project 3, full template 9 (back link, four buttons, body link, code block, two closing links). Every stop reports a solid 2px outline, violet on light surfaces and white inside a door panel. The ring on a contact card was seen in a screenshot; it follows the card radius.
    - About: the CV link is `/portfolio/cv/cv-placeholder.pdf` (200, `application/pdf`); dates compute `tabular-nums`; the text "What colleagues say" is not on the page; the photo loads. Contact: `mailto:` for email, `rel="me noopener"` on LinkedIn and GitHub. Work with me: the three parts start at the same height in the three cards (measured), and "Email me" is the mailto.
  - Screenshots (final state) are in the session scratchpad, local only: `about-1440.png`, `about-375.png`, `work-1440.png`, `work-375.png`, `contact-1440.png`, `project-placeholder-1440.png`, `project-full-1440.png`, plus 375 versions and the home and index.
  - Cleanup: the temporary project file and its image folder are deleted, no `zz-tmp` in `src/`, `public/` or `dist/`; `.playwright-mcp/` deleted; preview server stopped. Mistake, corrected: the first preview was started without the base path, so every page of that first sweep was the 404 page; those measurements were thrown away and everything above comes from the preview started from PowerShell with the two variables set.
  - Strings needed that do not exist: none for these pages. Two things for content-editor: `/images/placeholders/` is now written in two files (`src/content.config.ts` and `src/lib/projects.ts`); one exported constant, like `PLACEHOLDER_LINK`, would remove the second copy. The hidden ": <title>" after "View project" and the "<label>: <title>" names of the action buttons are still built in components.
  - Open or uncertain.
    - `Testimonials.astro` has not been rendered with a real item; look at it when the owner picks the first recommendation.
    - A project card with a cover was seen once, with a made-up image; the first real screenshot deserves a look on the index and on the home.
    - The home's featured card has no image until the optimizer has a real screenshot.
    - Contact at 1440 is a short page with open space under the channels.
    - The contact cards have no icons (see the design decisions); a LinkedIn mark would have to come from an approved source.
    - `/articles/` in the nav still leads to the 404 page (Part 7).
  - Not checked: Firefox, Safari, a real phone, a screen reader, 200% zoom (Part 8), GitHub Pages itself (nothing deployed), the mobile menu after this change (header untouched).
- [2026-11-28] Part 4 home changes and fixes, and Part 5 (Projects index and project page) built (local only, not committed, not deployed, not reviewed).
  - Home, owner changes.
    - `Hero.astro` renders `home.eyebrow` ("Credit & Portfolio Analytics") where the name was; the `h1` is still the headline; the full name stays in the header.
    - SQL and Excel have a neutral icon each in `src/lib/toolIcons.ts`: a database cylinder and a spreadsheet grid, both drawn for this site as one 24x24 filled path (no product logo, no outside source), rendered at the same 16px and gray as the others. VBA and Power BI stay text chips: no neutral glyph says "VBA" or "Power BI" without inventing a mark, and no project uses them.
  - Home, review findings.
    - 1: the "What I’m building" section lists projects with `status: in-construction` that are not the featured one. Checked with a temporary `live` and a temporary `planned` project: neither appeared on the home.
    - 4: the focus ring of a project card and of an article card follows the 20px card radius (the ring sits on a pseudo-element that now has the card radius). Seen in a screenshot for the project card; the article card has the same rule but there is no article to look at.
    - 5: the `import.meta.glob` guard is gone from `LatestArticles.astro`. With 0 articles the section still renders nothing (0 matches for "Latest articles" in `dist/index.html`). The build now prints one more warning, `The collection "articles" does not exist or is empty`, next to the glob-loader one, until Part 7.
    - 6: `ProjectActions.astro` imports `PLACEHOLDER_LINK` from `src/site.config.ts`.
    - 7: new `Cover.astro` shows every cover at 16:9 (`object-fit: cover`, intrinsic 1600x900) and takes `coverAlt` as `alt`. In the featured card on wide screens the cover is a framed 16:9 image beside the text, centered in the card, so no bands at any width. Measured ratio 1.778 at 320, 375, 768 and 1440 on the home and the project page. A 1200x1000 test image was cropped around its center, not letterboxed.
  - Part 5, pages: `src/pages/projects/index.astro` and `src/pages/projects/[id].astro` (one template, seven pages).
  - New components: `Cover`, `Icon` (one 24x24 path in the text color; `ToolIcon` uses it now), `ProjectFilters`, `FilterGroup`, `ProjectHeader`, `PlaceholderNotice`, `Prose`, `DataNote`, `ClosingCta`. New helper `src/lib/actionIcons.ts`. New stylesheet `src/styles/prose.css`. `global.css` gains `[hidden] { display: none !important; }`. `ProjectCard` shows the domain name beside the badge and takes `heading` (`h2` or `h3`); `ProjectGrid` passes it and puts `data-project`, `data-domain` and `data-status` on each item.
  - Projects index.
    - Heading and intro from `projectPages.index`; all non-draft projects as cards; card titles are `h2` here (`h3` on the home, under a section heading).
    - Filters: pill buttons in two groups (`role="group"` named by "Domain" and "Status"), "All" plus one button per value, one pressed per group (`aria-pressed`). The pressed pill is solid violet, the others white with a gray edge. A group offers only values some project has and is shown only when it has more than one value, so today the page shows Domain (six values) and no Status group (all seven are In construction). The block is `hidden` until the script runs: without JavaScript the page is the full list and no dead buttons.
    - The result line is `role="status"`: it shows "3 / 7" in tabular figures followed by a visually hidden "Projects" (from `projectPages.index.heading`), or `projectPages.index.empty` when nothing matches. The choice is kept in the query string (`?domain=credit&status=planned`) with `history.replaceState` and read on load.
  - Project page, in order: back link, status badge with the domain, `h1` title, summary, tool chips, action buttons, cover (beside the text on wide screens, under it on small ones), placeholder notice, Markdown body, data note, closing doors.
    - Action buttons: outline pills with an icon and the label from `labels.projectLinks`; `aria-label` is "<label>: <project title>". Rendered only for a field that exists and is not `PLACEHOLDER_LINK`; no list at all when there is none (today, on all seven pages). Icons, in the button color: Streamlit for the app when the project's tools include `streamlit`, otherwise a neutral window drawn for this site; GitHub for the code; the neutral spreadsheet for the model; YouTube for the video. GitHub and YouTube paths are from Simple Icons 15.0.0 (CC0), copied from the npm package, source noted in the file.
    - Body: `Prose` with `sectioned`. Each `h2` gets a short violet bar; from 1024px the `h2` sits in a left column and its content beside it, so the four fixed sections read as a structure, not a wall of text. `prose.css` styles headings, paragraphs, lists, links, bold, quotes, images, rules, tables (tabular figures, a wide table scrolls inside itself) and code, for articles to reuse without `sectioned`. Code blocks are forced to palette colors, which switches off the highlighter's colors.
    - Data note: a white card headed by `projectPages.page.dataNote` with a small aqua square (the data color, as a mark, not text). Only when `dataNote` exists; none today.
    - Closing: one solid panel per entry of `projectPages.page.closing` that matches `audience`, violet for hiring and blue for clients, the two doors of the home again. `both` shows two side by side; one audience shows one, full width.
    - Placeholder notice: on every page whose entry has `placeholder: true` (all seven), an alert bar (`#B45309` on `#FDF3E7`, 4.58) with a warning icon and the words "Placeholder content", between the header and the body. No config string exists for it; the two words are typed in `PlaceholderNotice.astro` and need a string owned by content-editor.
    - No dates are shown (0 `time` elements). Page title is the project title, meta description is the summary.
  - Iteration after the first screenshots: (1) a four-column table pushed the page sideways at 320px, so tables now scroll inside themselves; (2) the two closing doors laid out differently because the longer question wrapped, so both now stack question over link; (3) the featured cover column on the home is a little wider; (4) the index went from `h1` straight to `h3`, so card titles there are `h2`.
  - `npm run build` (defaults, exit 0, final state of `dist/`):
    ```
    23:49:09   ├─ /404.html (+11ms)
    23:49:09   ├─ /projects/portfolio-optimizer/index.html (+45ms)
    23:49:09   ├─ /projects/three-statement-model/index.html (+3ms)
    23:49:09   ├─ /projects/credit-portfolio-analytics/index.html (+5ms)
    23:49:09   ├─ /projects/prelegal/index.html (+3ms)
    23:49:09   ├─ /projects/reto-financiero/index.html (+3ms)
    23:49:09   ├─ /projects/trading-workstation/index.html (+2ms)
    23:49:09   ├─ /projects/debt-markets/index.html (+2ms)
    23:49:09   ├─ /projects/index.html (+7ms)
    23:49:09   ├─ /index.html
    23:49:09 [WARN] [content] The collection "articles" does not exist or is empty. Please check your content config file for errors.
    23:49:09 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    23:49:09 [build] 10 page(s) built in 1.39s
    23:49:09 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (41 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Pages build (PowerShell, `SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, exit 0, `10 page(s) built`, env vars cleared, default build left in `dist/`). Across all ten HTML files: 21 distinct `href` and `src` values under `/portfolio/`; the only others are `#main`, the nine canonicals, LinkedIn, GitHub and the mailto. The sitemap lists nine URLs: the home, `/portfolio/projects/` and the seven project pages. 0 `#placeholder` in any page. Colors in the built CSS: the 13 palette values plus `#0000`.
  - Browser (Playwright, Chromium, `astro preview` of the `/portfolio/` build).
    - Home, index and optimizer page at 320, 375, 768 and 1440: no horizontal scroll, no element past the right edge, one `h1` each, 0 failed requests, 0 empty `section`, `ul` or `h2` in `main`. The two temporary project pages were checked at the same four widths (after the table fix, no scroll at 320).
    - Headings. Home: as before, with `h2` "What I’m building". Index: `h1` Projects, then seven `h2` titles. Optimizer: `h1` Portfolio Optimizer; `h2` The question, How it works, What it shows, Limits and next steps, Hiring for this?, Want this for your team?.
    - Filters by mouse, with the two temporary projects present (9 cards, both groups shown): Credit gives 3 cards and "3 / 9"; adding Planned gives 0 cards and the empty message; after a reload the same two pills are pressed and the list is still empty. By keyboard: Tab walks every pill in order with a solid 2px violet ring; Enter on Trading gives 2 cards; Space on In construction gives 1. Chromium's accessibility snapshot: two groups named "Domain" and "Status", buttons with the pressed state, `status: 9 / 9 Projects`.
    - JavaScript disabled, `/projects/?domain=credit` at 375: all 7 cards visible, 0 filter buttons visible.
    - Conditional parts, temporary project 1 (`live`, four real links, `dataNote`, `audience: hiring`, real cover path, no `placeholder`): Live badge, four buttons each with an icon and an `aria-label`, each `href` the URL from the file; cover 16:9 with its alt text; data note; one closing door ("Hiring for this?"); no placeholder notice. Temporary project 2 (`planned`, `audience: clients`, two `#placeholder` links, `placeholder: true`, no cover): Planned badge, no buttons, no cover, no data note, one closing door ("Want this for your team?"), the notice. The Markdown body of temporary project 1 exercised a link, bold, inline code, nested lists, an `h3`, a quote, a code block and a table; the table keeps its table role in the snapshot and its cells compute `tabular-nums`.
    - Contrast, computed from rendered colors, new pairs: pressed pill white on violet 7.21; pill ink on white 17.25; filter labels, count, intro and summary secondary on background 5.21; domain on white 5.42; action button violet on white 7.21; body ink on background 16.58; body link and back link `#1F6FD4` on background 4.71; inline code ink on `#F0EEF5` 15.00; quote secondary on background 5.21; data note text secondary on white 5.42; closing white on violet 7.21 (blue door 4.90 as on the home); Live badge ink on aqua 5.35; notice `#B45309` on `#FDF3E7` 4.58. Lowest is 4.58.
    - Focus rings seen in screenshots: a project card (rounded) and an action button. The rest read from computed styles.
  - Screenshots (final state, full page) in the session scratchpad (local, not in the repo): `home-1440.png`, `home-375.png`, `projects-1440.png`, `projects-375.png`, `project-1440.png`, `project-375.png`, `project-full-1440.png` (temporary project 1), plus `filters-empty-1440.png` and `card-focus-1440.png`.
  - Cleanup: the two temporary project files and the temporary image folder `public/images/projects/zz-tmp-full/` are deleted; no `zz-tmp` in `src/`, `public/` or `dist/`; `git status` lists only my files, the new ones and the files others had already changed. `.playwright-mcp/` deleted, preview server stopped.
  - Strings needed that do not exist in `src/site.config.ts` (for content-editor):
    - The placeholder notice: "Placeholder content" is typed in `PlaceholderNotice.astro`.
    - A result count for the filters. Today the line is "3 / 7" plus a hidden "Projects"; a screen reader says "3 / 7 Projects". A real phrase (singular and plural) would read better.
    - The home keeps one typed fragment from Part 4, the hidden ": <title>" after "View project"; the action buttons build their `aria-label` the same way ("Open app: <title>").
  - Open or uncertain.
    - Images inside a Markdown body: a root-relative path (`![x](/images/...)`) is not put under the base, so it 404s on GitHub Pages (seen with the temporary project). No body has an image yet. It needs a Markdown plugin in `astro.config.mjs` (devops) or a rule for content before the first screenshot goes into a body.
    - Brand marks on buttons and chips (Streamlit, GitHub, YouTube) are drawn in the site's violet or gray. The icon data is CC0; each owner's trademark guidelines on recoloring were not checked. If that matters, the neutral glyphs can replace them.
    - Code blocks: the highlighter (Shiki) writes its own colors inline; the stylesheet overrides them with `!important`. Cleaner would be to switch highlighting off in the Astro config (devops).
    - The Status filter group is not on the page today because it would have one value. It appears by itself when a second status exists.
    - The data note and the closing doors use `h2`, so they sit at the level of the four body sections.
    - Project `question` (frontmatter) is not rendered anywhere; the body's "The question" section is.
  - Not checked: the article card's new focus ring (no article), hover states by eye, 200% zoom, Firefox, Safari, a real phone, a real screen reader announcing the status line (Part 8), GitHub Pages itself (nothing deployed).
- [2026-11-28] Part 4 (Home) built (local only, not committed, not deployed, not reviewed; waits for the owner's sign-off on the visual direction).
  - Page: `src/pages/index.astro` now composes Hero, Doors, ProofStrip, featured project, "In construction" grid and LatestArticles; the Part 2 placeholder and its "under construction" note are gone. All copy and links come from `src/site.config.ts` and the projects collection. The only text typed in a component is a visually hidden ": <project title>" after "View project", so the link has a distinct accessible name.
  - New components: `Hero`, `Doors`, `Door`, `ProofStrip`, `SectionHeader`, `FeaturedProject`, `ProjectCard`, `ProjectGrid`, `ProjectActions`, `StatusBadge`, `ToolList`, `ToolIcon`, `LatestArticles`, `ArticleCard`. New helpers in `src/lib/`: `links.ts` (`isExternal`, `resolveHref`), `projects.ts` (`getProjects`: no drafts, sorted by `order`; `projectPath`), `toolIcons.ts`. `src/styles/global.css` gains `.visually-hidden`, `.section`, `.button` (violet, plus `.outline`) and `.arrow-link`. Reusable in Part 5: `ProjectCard`, `ProjectGrid`, `StatusBadge`, `ToolList`, `ToolIcon`, `ProjectActions`.
  - Design decisions.
    - The two doors are the signature: two solid panels side by side, Hiring in violet `#820AD1` and Need a project done in blue `#1F6FD4`, white text and white pill links in the door's color. The brand pair shown as two poles, without a second gradient. The deep blue is used as the fill (not `#3A8DF2`) because white text on `#3A8DF2` does not reach 4.5.
    - Gradient: still only the 4px header bar (one gradient surface per page).
    - Hero: name in violet, headline as the single `h1` (72px at 1440), subline, photo as a rounded square on the right. On phones the photo is 72px beside the name so the doors start early.
    - Everything else is neutral: white cards with a 1px line border and 20px radius, no shadows. Aqua is not used on the page today (no Live project, no data).
    - Status badges per the contract: Live aqua fill with ink text (white on `#0BA376` fails contrast), In construction violet outline, Planned gray outline.
    - Tools are chips with icon and visible name, so the visible name is the accessible name. Icons: one path each from Simple Icons 15.0.0 (CC0), inlined in `src/lib/toolIcons.ts` with the source in a comment, drawn in secondary gray; no dependency. Icons exist for Python, Streamlit, Scala, Spark, Databricks, Looker, Astro, Unity, Next.js, TypeScript, FastAPI. SQL, Excel, VBA and Power BI have no icon in that set and render as text chips. No CFA Institute logo anywhere.
    - Project cards: the whole card is one link to `/projects/<id>/`; a project with `tools: []` renders no list at all. No dates shown.
    - Featured cover: `alt=""` (the contract has no cover alt field). On wide screens the whole image shows inside its cell (`object-fit: contain` on the soft line color) instead of being cropped.
    - `ProjectActions` renders one outline button per link field that exists and is not `#placeholder`; it renders nothing today. Logos on these buttons are Part 5.
    - Latest articles: `LatestArticles` checks for files with `import.meta.glob` before calling `getCollection`, so the "collection is empty" warning does not appear; with 0 articles it renders nothing. The glob-loader warning (content config) still prints on every build.
    - External links: `rel="noopener"`, same tab, with a small arrow icon. The CV link works (200, PDF) and carries `data-placeholder` in the markup; it has no visible mark.
  - Iteration after the first screenshots: (1) a dashed edge on the CV pill looked like a rendering fault, removed in favor of the data attribute; (2) the featured cover was cropped on desktop, now shown whole; (3) on phones the photo moved beside the name, which brought the first door from 495px to 410px at 375 wide.
  - `npm run build` (defaults, exit 0, final state of `dist/`):
    ```
    23:07:38   ├─ /404.html (+69ms)
    23:07:39   ├─ /index.html (+47ms)
    23:07:39 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    23:07:39 [build] 2 page(s) built in 2.67s
    23:07:39 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (29 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Pages build (PowerShell, `SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, exit 0, `2 page(s) built`, env vars cleared, default build left in `dist/`). Every `href` and `src` in `dist/index.html`: 20 under `/portfolio/` (home, five nav paths, two CSS files, two favicons, the photo, the cover, the CV and the seven project paths; `/portfolio/projects/` is both a nav path and the "All projects" link), plus `#main`, the canonical, LinkedIn, GitHub and the mailto. None outside the base. One `h1`, 0 em dashes, 0 HTML comments, no "Latest articles" text. Sitemap unchanged (one `<loc>`).
  - Browser (Playwright, Chromium, `astro preview` of the `/portfolio/` build):
    | Viewport | Horizontal scroll | Elements past the right edge | Doors (top to bottom, px) | Photo and cover loaded |
    |---|---|---|---|---|
    | 1440x900 | no | 0 | both 456 to 683, side by side, above the fold | yes |
    | 768x1024 | no | 0 | both 425 to 755, side by side, above the fold | yes |
    | 375x812 | no | 0 | Hiring 410 to 698 (whole door above the fold), clients 714 to 950 (top visible) | yes |
    | 320x640 | no | 0 | Hiring from 448 | yes |
    - Requests: 0 failed. `/portfolio/cv/cv-placeholder.pdf` 200 `application/pdf`; `/portfolio/projects/portfolio-optimizer/` 404 with the 404 page (expected until Part 5).
    - Headings: `h1` headline; `h2` Hiring, Need a project done, Featured project, In construction; `h3` the seven project titles.
    - Fonts computed: headings Space Grotesk Variable, body Inter Variable.
    - Contrast, computed in the page from the rendered colors for every text node in `main`: violet on background 6.93; ink on background 16.58; secondary on background 5.21; white on violet 7.21; violet on white 7.21; white on `#1F6FD4` 4.90; `#1F6FD4` on white 4.90; ink on white 17.25; secondary on white 5.42; `#1F6FD4` on background 4.71. Lowest is 4.71.
    - Keyboard at 1440: skip link, name, five nav links, CV, LinkedIn, About, Work with me, Contact, View project, All projects, the six cards in order, footer. Every stop reports a solid outline: violet on light surfaces, white inside the doors, and on the cards the outline belongs to the pseudo-element that covers the whole card. Read from computed styles, not looked at stop by stop.
    - Full-page screenshots reviewed by eye at 1440, 768, 375 and 320.
  - `ArticleCard` was looked at once on a temporary page with made-up data (`src/pages/tmp-article.astro`, deleted, `dist/` rebuilt without it). Mistake, corrected: I ran one Pages build from Git Bash, which rewrote `BASE_PATH=/portfolio/` into a Windows path and broke every URL in that build; the measurements above are all from the PowerShell build that followed. The saved screenshots were taken from that PowerShell build while the temporary page still existed; the home page markup and CSS were the same.
  - `.playwright-mcp/` deleted. Preview server stopped.
  - Not checked: the Live and Planned badges in a browser (no project has those states; ink on aqua is about 5.4 by hand calculation, not measured), `LatestArticles` with a real article (0 articles; the card alone was viewed), `ProjectActions` with a real link, hover states by eye, the mobile menu after this change (header untouched), Firefox, Safari, a real phone, a screen reader, 200% zoom (browser and device checks are Part 8), GitHub Pages itself (nothing deployed).
  - Open, for the owner or the orchestrator:
    - The name shows twice on the first screen (header and hero), because the brief asks for the full name in the hero. Say if the hero should drop it.
    - Excel, SQL, VBA and Power BI show as text chips. A neutral icon per tool is possible if preferred.
    - The featured project and the six cards all read "In construction" under a section also named "In construction"; correct by the data, repetitive to the eye.
    - Short summaries ("An educational game.") leave some cards mostly empty; real summaries will fix it.
    - A cover alt field does not exist in the contract; covers are decorative for now.
- [2026-11-28] Review finding B1 done (local only, not committed, not deployed, not re-reviewed): the 404 page always has `noindex` and has no canonical.
  - `src/layouts/BaseLayout.astro`: one optional boolean prop, `noindex` (default `false`). When a page sets it, the layout always renders `<meta name="robots" content="noindex">` and leaves out `<link rel="canonical">`. Without it nothing changes: canonical on every page, `noindex` only while `site.noindex` is true. `src/pages/404.astro` passes `noindex`. No other file changed.
  - `npm run build` (defaults, exit 0, final state of `dist/`):
    ```
    22:46:18 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    22:46:18 [build] 2 page(s) built in 1.03s
    22:46:18 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (12 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Canonical and robots tags found in the built files, three builds, each exit 0 with `2 page(s) built`:
    | Build | `dist/404.html` | `dist/index.html` |
    |---|---|---|
    | Pages (`SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, PowerShell), `site.noindex` true | `noindex`, no canonical | canonical `https://jluiscb100.github.io/portfolio/`, `noindex` |
    | Same Pages build with `noindex: false` set temporarily in `src/site.config.ts` | `noindex`, no canonical | canonical `https://jluiscb100.github.io/portfolio/`, no robots tag |
    | Defaults, flag back to true | `noindex`, no canonical | canonical `http://localhost:4321/`, `noindex` |
  - `src/site.config.ts` restored: `git diff src/site.config.ts` shows one changed line, the earlier `shortName`. Env vars are not set; `dist/` is a default build.
  - Mistake, corrected: I flipped the flag with PowerShell 5.1 `Get-Content -Raw` and `Set-Content -Encoding utf8`, which read the UTF-8 file as ANSI and wrote it back with a BOM, so the name became "JosÃ© ..." in `src/site.config.ts`. `git diff` showed it on the restore; fixed with a normal file edit. After the fix: the one-line diff above, no BOM (first bytes `2f 2f 20`), LF endings, built titles read "José Luis Cruz Balderas, CFA". The flag-off build ran with the damaged name; only its head tags were read, and the final default build and `astro check` ran after the fix.
  - Not checked: a browser (the change is two head tags, read in the built HTML), the sitemap (not touched), GitHub Pages itself (nothing deployed).
- [2026-11-28] Short name, F3, 404 page and PNG favicon done (owner-approved items; local only, not committed, not deployed, not reviewed).
  - Short name: `shortName` in `src/site.config.ts` is now `'Luis Cruz, CFA'` (content-editor's file; this one line was authorized by the orchestrator as a one-off). No breakpoint or spacing change was needed: the longer short name is 104px wide and fits at 320px with 74px to spare next to the Menu button (table below).
  - F3: the home link now prints the name once. New `src/lib/splitName.ts` splits `site.name` into the parts `site.shortName` keeps and the parts it drops; `src/components/SiteHeader.astro` wraps only the dropped parts in `<span class="full-only">`, hidden at 374px and below. Built markup: `<a class="brand"><span class="full-only">José </span>Luis Cruz<span class="full-only"> Balderas</span>, CFA</a>`. `textContent` is "José Luis Cruz Balderas, CFA" at every width (was "...CFALuis Cruz"). The helper throws at build time if the short name is not contained, in order, in the full name.
  - 404: new `src/pages/404.astro` on the base layout. Draft copy for the owner: title "Page not found", heading "Page not found", sentence "This page does not exist or has moved.", link "Back to the home page" (`withBase('/')`). The build emits `dist/404.html`.
  - Favicon: `public/favicon.png`, 96x96, 3,230 bytes, RGBA, rendered from `public/favicon.svg` with a one-off `node -e` command using the `sharp` in `node_modules` (density 216, `resize(96, 96)`, `png`); no dependency added, no script left. Why 96: it is an exact multiple of 16 and 32 (tab sizes at 1x and 2x) and of 48 (the multiple Google asks for), so it scales down cleanly and stays sharp on high-density screens, at 3 KB. Viewed: same monogram as the SVG. Layout tags, PNG first with `sizes` and SVG last so SVG-capable browsers keep the SVG:
    ```
    <link rel="icon" type="image/png" sizes="96x96" href="/portfolio/favicon.png">
    <link rel="icon" type="image/svg+xml" href="/portfolio/favicon.svg">
    ```
    No `apple-touch-icon`: the PNG has transparent rounded corners, which iOS fills with black, so the same file is not a good home screen icon; a proper one needs a second, square asset that the contract does not list.
  - `npm run build` (defaults, final state of `dist/`):
    ```
    22:31:10   ├─ /404.html (+13ms)
    22:31:10   ├─ /index.html (+4ms)
    22:31:10 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    22:31:10 [build] 2 page(s) built in 1.12s
    22:31:10 [build] Complete!
    ```
    The expected `[WARN] [glob-loader] No files found matching "*.md" in directory "src\content\articles"` appears on every build.
  - `npx astro check` (exit 0):
    ```
    Result (12 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Build with `SITE_URL=https://jluiscb100.github.io` and `BASE_PATH=/portfolio/` (PowerShell, exit 0, `2 page(s) built in 1.07s`, env vars cleared afterwards, default build left in `dist/`). `dist/404.html` read in full: every `href` is absolute under the base (`/portfolio/`, the five nav paths, `/portfolio/favicon.png`, `/portfolio/favicon.svg`, `/portfolio/_astro/BaseLayout.2D3ik-AM.css`) or external; no relative URL; `<meta name="robots" content="noindex">` present. `sitemap-0.xml` has one `<loc>`, `https://jluiscb100.github.io/portfolio/`: the 404 page is not listed.
  - Browser check (Playwright, Chromium, `astro preview` of the `/portfolio/` build). Header, each width measured with a forced 15px scrollbar and with none:
    | Viewport | Brand text | Brand width | Gap to Menu, scrollbar / none | One row | Header height | Horizontal scroll |
    |---|---|---|---|---|---|---|
    | 320 | Luis Cruz, CFA | 104px | 74px / 89px | yes | 72px | no |
    | 360 | Luis Cruz, CFA | 104px | 114px / 129px | yes | 72px | no |
    | 374 | Luis Cruz, CFA | 104px | 128px / 143px | yes | 72px | no |
    | 375 | full name | 214px | 19px / 35px | yes | 72px | no |
    | 768 | full name | 214px | 384px / 398px | yes | 72px | no |
    | 1440 | full name | 241px | button hidden, nav inline | yes | 72px | no |
  - Accessible name of the home link, read from Chromium's accessibility tree (CDP `Accessibility.getFullAXTree`): "Luis Cruz, CFA" at 320px, "José Luis Cruz Balderas, CFA" at 1440px. One name at each width, equal to the visible text. Playwright's own name computation (`ariaSnapshot`, `getByRole`) reports "Luis Cruz , CFA" at 320px, with a space where the hidden span sits; Chromium's tree does not have it.
  - 404 in the browser: `/portfolio/projects/does/not/exist`, `/portfolio/no-such-page/` and `/portfolio/deep/er/missing` all answer 404 with the 404 page (3,599 bytes), so the preview server does serve it for unknown URLs. At 375 and 1440px from the three-level-deep URL: stylesheet and both fonts loaded, one `h1`, home link resolves to `/portfolio/`, noindex present, no nav item marked current, no horizontal scroll. Screenshots at both widths reviewed by eye. The only console error is the 404 status of the page itself.
  - Requests: `/portfolio/favicon.png` 200 `image/png` 3,230 bytes; `/portfolio/favicon.svg` 200 `image/svg+xml` 550 bytes.
  - Keyboard at 320px: Tab reaches skip link, brand ("Luis Cruz, CFA"), Menu; Enter opens (`aria-expanded="true"`); five Tabs walk Projects, Articles, About, Work with me, Contact; Escape closes and focus returns to the button; Space opens again. Every stop had the solid violet outline.
  - `.playwright-mcp/` deleted.
  - Mistake, corrected: my first insert into this file picked up a stale `entry.md` left in the shared scratchpad by an earlier agent (an old copy of the devops phase C entry, 47 lines) and put it at the top of this section. Removed in the next command, after checking the 47 lines matched that file exactly; `git diff` shows no line of the previous file deleted and the stale text is gone.
  - Open: the 404 page gets a canonical like every page, `https://jluiscb100.github.io/portfolio/404/`, a URL that does not exist. Harmless while `noindex` is on; to drop it the layout needs an option, not added because nobody asked. Decide before `noindex` is removed.
  - Not checked: which icon a real browser tab picks (the tag order follows the usual SVG-with-fallback pattern; headless Chromium shows no tab), Safari and Firefox, a real phone, a screen reader, 200% text zoom, the no-JavaScript fallback after this change, GitHub Pages itself serving `404.html` (nothing is deployed).
- [2026-11-28] Part 2 review fixes done (local only; not committed, not deployed, not re-reviewed): N1, N3, N6, N9, N10, N12. N7 needed no code change. N2 (404 page) not done: not approved.
  - N12 noindex: `src/layouts/BaseLayout.astro` renders `<meta name="robots" content="noindex">` when `site.noindex` is true (field added by content-editor). Present in both builds.
  - N3 favicon: new `public/favicon.svg`, linked in the layout as `<link rel="icon" type="image/svg+xml">` through `withBase('/favicon.svg')`. A white "JC" monogram drawn as stroked paths (no font dependency) on a rounded square with the diagonal violet to blue gradient (`#820AD1` to `#3A8DF2`, white `#FFFFFF`). Rasterized at 16px and 32px in Chromium and reviewed enlarged: both letters are readable at 16px (soft edges, 1.4px strokes), clean at 32px. The plain-gradient fallback was not needed. SVG only: Chromium, Firefox and Edge use it; Safari support for SVG favicons is limited, so Safari may show a blank or default tab icon. Suggest adding a 32px PNG or ICO fallback before v1, not needed for the temporary URL.
  - N6: `src/components/withBase.ts` moved to `src/lib/withBase.ts`; imports updated in `BaseLayout.astro`, `SiteHeader.astro`, `SiteNav.astro`. Use `withBase()` from `src/lib/` for every internal link and `public/` asset.
  - N1 header: two changes in `src/components/SiteHeader.astro`. (1) At 374px and below (`max-width: 23.4rem`) the brand link shows `site.shortName` ("Luis Cruz") in place of the full name; both are in the markup and one is `display: none`, so assistive technology reads only the visible one. (2) The Menu button's side padding went from `--space-4` to `--space-3` (button 103px to 95px), so the full name still fits at 375px when a 15px desktop scrollbar is present. The full name with the CFA designation stays in the header from 375px up, and on the page and footer at every width.
  - N9: `src/components/PaletteSwatches.astro` deleted with its use and style in `src/pages/index.astro`. The page still shows both fonts and violet, link blue, ink, secondary text, the alert pair and the gradient bar. The aqua and the blue fill are no longer shown anywhere until Part 4. "CFA blue" no longer appears in the built HTML.
  - N10: `.visually-hidden` removed from `src/styles/global.css`; the HTML comment in the header is now a frontmatter comment. The built HTML has 0 comments.
  - `npm run build` (defaults, final state of `dist/`):
    ```
    22:16:20 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    22:16:20 [build] 1 page(s) built in 659ms
    22:16:20 [build] Complete!
    ```
  - `npx astro check`:
    ```
    Result (9 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
    (9 files, was 10: one component deleted.)
  - Build with `SITE_URL=https://jluiscb100.github.io` and `BASE_PATH=/portfolio/` (PowerShell, exit 0, env vars cleared afterwards, default build left in `dist/`). Head tags:
    ```
    <link rel="canonical" href="https://jluiscb100.github.io/portfolio/">
    <meta name="robots" content="noindex">
    <link rel="icon" type="image/svg+xml" href="/portfolio/favicon.svg">
    <link rel="stylesheet" href="/portfolio/_astro/index.Iq4ifUYv.css">
    ```
    Every root-relative `href` is under `/portfolio/` (`/portfolio/`, the five nav paths, `favicon.svg`, the CSS); 0 CSS `url()` outside `/portfolio/_astro/`; sitemap `<loc>` is `https://jluiscb100.github.io/portfolio/`. This inspection ran before the button padding change; the rebuild after it (CSS `index.CGjcB8yi.css`) was checked in the browser only.
  - Browser check (Playwright, Chromium, `astro preview` of the `/portfolio/` build). Header measured at each width, with a 15px scrollbar present up to 375px:
    | Width | Brand text | Brand and button on one row | Header height | Horizontal scroll |
    |---|---|---|---|---|
    | 320 | Luis Cruz | yes | 72px | no |
    | 360 | Luis Cruz | yes | 72px | no |
    | 374 | Luis Cruz | yes | 72px | no |
    | 375 | full name | yes (19px between name and button) | 72px | no |
    | 768 | full name | yes | 72px | no |
    | 1440 | full name | button hidden, nav inline | 72px | no |
    Before the padding change, 375px with the scrollbar wrapped (header 105px); that is why the second change was made. Full-page screenshots at 320 and 375 reviewed by eye.
  - Requests: page, CSS, both latin woff2 and `/portfolio/favicon.svg` all 200 (`image/svg+xml`); 0 console errors (the `favicon.ico` 404 is gone).
  - Keyboard at 320px: Tab reaches skip link, brand ("Luis Cruz"), Menu; Enter opens (`aria-expanded="true"`); five Tabs walk Projects, Articles, About, Work with me, Contact; Escape closes and focus returns to the button; Space opens again. Every focused element had the solid violet outline.
  - Not checked: Firefox, Safari (including how it treats the SVG favicon), a real phone, a screen reader, the favicon in a real browser tab (checked as a 200 response and as a 16px and 32px raster, not by looking at a tab), the no-JavaScript fallback after these changes, and the live URL (nothing is deployed).
  - Open: the nav links still 404 on the public URL (N2). `CLAUDE.md` Commands now names `withBase()` in `src/lib/` (devops), matching the code.
- [2026-11-28] Part 2 site-builder share done (local only; not deployed, not reviewed): tokens, global styles, base layout and a placeholder home page.
  - Files: `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/SiteHeader.astro`, `SiteNav.astro`, `SiteFooter.astro`, `PaletteSwatches.astro`, `withBase.ts`, and `src/pages/index.astro` (replaced the devops template page).
  - Base path: `withBase()` in `src/components/withBase.ts` is the one place that prefixes `import.meta.env.BASE_URL`; use it for every internal link and `public/` asset. It lives in `components/` because that is the folder I own; move it if a `src/lib/` is ever agreed.
  - Fonts: imported from `@fontsource-variable/*` in the layout (no external font links). Family names are `Space Grotesk Variable` and `Inter Variable`.
  - Decision, tabular figures: `font-variant-numeric: tabular-nums` is applied to `table`, `time` and a `.tabular` utility class, not to `body`. Measured cause: with Inter, the tabular feature also widens hyphens ("Ex-Nubank, ex-dLocal" at 22px measured 240.2px with it against 231.6px without), which looked broken in the subline. Numbers shown as data must sit in one of those three contexts.
  - Gradient: one surface per page, the 4px bar at the top of the header.
  - Mobile menu: below 56rem (896px) the nav collapses behind a "Menu" button (`aria-expanded`, `aria-controls`, Escape closes and returns focus). Without JavaScript the button stays hidden and the nav stays visible. 768px therefore shows the collapsed menu; the full name plus five links does not fit on one row there.
  - Placeholder page: name, approved headline and subline from `site`, an alert-style note ("Site under construction. The pages in the menu are not published yet."), and four palette swatches. The note sentence and the swatch labels are the only text not taken from `site`; both go away in Part 4.
  - `npm run build` (defaults):
    ```
    21:38:03   ├─ /index.html (+13ms)
    21:38:04 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    21:38:04 [build] 1 page(s) built in 727ms
    21:38:04 [build] Complete!
    ```
  - `npx astro check`:
    ```
    Result (10 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Build with `SITE_URL=https://jluiscb100.github.io` and `BASE_PATH=/portfolio/` (PowerShell, env vars cleared afterwards): every root-relative `href` in `dist/index.html` is under `/portfolio/` (`/portfolio/`, `/portfolio/projects/`, `/portfolio/articles/`, `/portfolio/about/`, `/portfolio/work-with-me/`, `/portfolio/contact/`, `/portfolio/_astro/index.B72OR3Nx.css`); all 10 font `url()` in the CSS are under `/portfolio/_astro/`; canonical is `https://jluiscb100.github.io/portfolio/`. Default build gives `/`, `/projects/` and so on, no doubled slashes.
  - Browser check (Playwright, Chromium, `astro preview` of the `/portfolio/` build) at 375, 768 and 1440px: no horizontal scroll at any width; full-page screenshots reviewed by eye. Requests: page, CSS, `space-grotesk-latin-wght-normal` and `inter-latin-wght-normal` woff2 all 200. Computed: h1 `"Space Grotesk Variable"`, body `"Inter Variable"`, both reported loaded by `document.fonts`; background `rgb(251, 250, 252)`, text `rgb(26, 26, 36)`, footer links `rgb(31, 111, 212)`. Keyboard at 375px: Tab reaches skip link, name, Menu button; Enter opens (`aria-expanded="true"`), next Tab lands on Projects with a 2px violet focus outline; Escape closes and focus returns to the button. At 1440px the button is hidden and the nav is inline.
  - Not checked: Firefox and Safari, a real phone, a screen reader, the no-JavaScript fallback in a browser, and widths under 375px.
  - Open: no favicon exists in `public/` (not my folder), so the layout has no favicon link and the browser logs one 404 for `/favicon.ico`; that was the only console error. The five nav targets 404 until their pages are built (expected in Part 2). Social preview meta tags are left for Part 8.

## content-editor

- [2026-11-29] Owner decisions after Part 8 applied in the content files (local only, not committed, not deployed, not reviewed).
  - Credentials (`src/copy/about.ts`). The three badges the owner provided are wired in, with his verification links character for character. The image files are untouched (same SHA-256 before and after).

    | Credential | `image` | `imageAlt` (draft) | `verifyUrl` |
    |---|---|---|---|
    | Chartered Financial Analyst (CFA Charter) | `/images/credentials/cfa-charter.png` | CFA Institute digital badge: CFA Charterholder. | `https://credentials.cfainstitute.org/83c5fe4c-7161-4389-93cc-166b87c34c83#acc.45ckjYie` |
    | Google Advanced Data Analytics Professional Certificate | `/images/credentials/google-advanced-data-analytics.png` | Google digital badge: Advanced Data Analytics Certificate. | `https://www.credly.com/badges/677f85d8-44ec-4fad-ac6c-d4336903c3a3/public_url` |
    | McKinsey.org Forward Program | `/images/credentials/mckinsey-forward.png` | McKinsey.org digital badge: Forward. | `https://www.credly.com/badges/70308c4a-721b-4fb0-b2fd-5d3c076b48b1/public_url` |

    DELF B2 and PLIUL are unchanged: no `image`, no `verifyUrl`. Order, names, issuers and dates unchanged. Each alt was written after looking at the image and says the issuer and the words on the badge; the three are marked DRAFT in the file and listed under "Pending owner input".
  - Review finding 3 (type). `Credential` is now the common fields plus a union: either `image` and `imageAlt` together, both required, or neither. Proof, with a temporary file that had `image` and no `imageAlt` (removed after): `astro check` gave 1 error, "Property 'imageAlt' is missing in type ... but required in type '{ image: string; imageAlt: string; }'". `CredentialCard.astro` compiles unchanged; its `imageAlt = ''` default is now dead code for site-builder to drop. `verifyUrl` is still a plain string: nothing checks that it is a URL.
  - Review finding 11 (strings), in `src/site.config.ts`: `site.skipLink` "Skip to content", `site.menuLabel` "Menu", and the new export `socialImageAlt`, composed from `site.name` and `site.headline`, which gives "José Luis Cruz Balderas, CFA. I build the tools finance runs on." All approved by the owner. "Table" stays in `astro.config.mjs`, approved as is.
  - Review finding 4: a comment above `site.name` says the social preview image (`src/lib/social-preview.html`) carries copies of `name`, `headline` and `subline` and must be rendered again if one changes.
  - "Pending owner input": the three badges and links are off the list; the three alt texts are on it. The four small strings were never on it. Everything else stays.
  - `npm run build` (exit 0):
    ```
    [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    [build] 15 page(s) built in 1.57s
    [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (72 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Seen in `dist/about/index.html`: three `img class="badge"` with the three paths and alts, three "Verify" links with the three URLs (the CFA one with its `#acc.45ckjYie` fragment), two neutral seals.
  - For site-builder: read `site.skipLink` in `BaseLayout.astro`, `site.menuLabel` in `SiteHeader.astro` and `socialImageAlt` in `BaseLayout.astro` (the three are still typed there); drop the `imageAlt = ''` default in `CredentialCard.astro`. The card writes `width="96" height="96"` for every badge; the three files are 400x400, so the ratio is right.
  - Not checked: the three verification URLs were not opened (no request to outside services); they are the owner's, copied as given.
- [2026-11-29] Owner decisions after Part 7 applied in the content files (local only, not committed, not deployed, not reviewed).
  - `src/copy/about.ts`. The file is approved in full; no DRAFT mark is left.
    - Last story paragraph, the owner’s sentence as the second one (typographic apostrophe): "Since August 2026 I’ve worked independently on financial models, credit portfolio analytics and finance automation. I sat the Advanced Financial Modeler (AFM) exam, awaiting results, and I’m now preparing for the CAIA. I build with coding agents such as Claude Code, and the finance logic and the structure still come first. The projects on this site are where that work is taking shape."
    - Agustin Gandara’s role: "Business Optimization Manager, dLocal".
    - `relationship` keeps its name (so the card component needs no change to compile) and now holds the short label for the place next to the date: "Same team" (Fernando Garcia, Ana Laura Martínez), "Senior colleague" (Laura Smart), "Direct manager" (Agustin Gandara).
    - Credentials: new exported type `Credential` with the contract’s fields (`name`, `issuer`, `date`, optional `image`, `imageAlt`, `verifyUrl`). `about.credentials` is `{ heading: 'Credentials', verifyLabel: 'Verify', items: Credential[] }`. The same five as before, in the same order, the CFA charter first; names, issuers and dates as on the LinkedIn profile. No item has `image` or `verifyUrl` yet: a made-up badge or a `#placeholder` link must not be shown, so the honest state is the neutral icon and no link. No extra field says which credentials will get a badge later; a comment above the data and "Pending owner input" do. AFM and CAIA not added.
  - Sample article. `placeholder-article.md` renamed to `sample-article.md`, so the URL is `/articles/sample-article/`. `draft` removed, `placeholder: true` kept. The body gained a fenced code block (Python, lorem ipsum names, one long line to test horizontal scrolling). Cover and inline image are still the two files in `public/images/placeholders/`.
  - Schema (`src/content.config.ts`). The rule "placeholder needs draft" is gone, as the contract now says. One new rule: an article without `placeholder: true` cannot use a cover under `/images/placeholders/` (review finding 7). It covers the cover only; an image inside a Markdown body is not seen by the schema. The contract does not state this rule in words; it follows from "the sample article is the only place" and can be added to the contract if the owner wants it written.
  - `src/site.config.ts`. `articlePages.sample.badge` "Sample" and `articlePages.sample.notice` "Sample article to preview the layout."; `articlePages.index.elsewhere` is the page’s own "All projects" link (review finding 10). The empty state is not visible while the sample is listed; `index.empty` and `index.elsewhere` stay for after its removal. DRAFT marks cleared on the Articles strings. The `PLACEHOLDER_IMAGES` comment now says what is true: only the sample article shows a stand-in image (findings 7 and 11).
  - "Pending owner input": the approved About and Articles drafts are removed; the sample article line is rewritten; the three badge images and verification URLs are added.
  - `npm run build` (exit 0), one page more than before:
    ```
    ├─ /articles/sample-article/index.html (+6ms)
    ├─ /articles/index.html (+8ms)
    [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    [build] 15 page(s) built in 1.43s
    ```
    The first try failed on another agent’s temporary article in `src/content/articles/` (no cover); it passed once that file was gone.
  - `npx astro check` (exit 0): the data shapes changed without breaking a component.
    ```
    Result (69 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - A temporary article without `placeholder: true` and with the stand-in cover failed the build, then was removed:
    ```
    [InvalidContentEntryDataError] articles → zz-tmp-content-editor data does not match collection schema.
      cover: An image in /images/placeholders/ is only allowed in the sample article (placeholder: true). Use the article's own cover.
    ```
  - Seen in `dist/` after the final build: About has the new sentence, the new role and the three labels; the sample page has a `pre`.
  - For site-builder (not done here, none of it is rendered yet): the Credentials grid of badge cards with the neutral icon, `verifyLabel` and the "Verify" link only when `verifyUrl` exists (About still draws the list with `EntryList`, under the new heading); the "Sample" badge on the card and the page and the notice at the top, from `articlePages.sample`; `src/pages/articles/index.astro` still reads `home.inConstruction.cta` and should read `articlePages.index.elsewhere`; the short label next to the date on the testimonial cards.
  - To decide: the home now lists the sample under "Latest articles", so lorem ipsum shows on a home card too, without a badge until the card has one. Lorem ipsum is in `dist/index.html`, `dist/articles/index.html` and the sample page.
- [2026-11-29] Part 6 approval applied and Part 7 content prepared (local only, not committed, not deployed, not reviewed).
  - Part 6, the owner’s changes, in `src/copy/`. The three files are marked approved; the Part 6 strings are off "Pending owner input".
    - About story: "That habit comes from how I started." removed. The Vancouver paragraph opens with "From 2022 to 2024 I did a two-year co-op program in Vancouver, alongside my CFA exam preparation."; its other two sentences are unchanged. Chronology kept.
    - Figures back, in his quoted wording: "Later I automated that reconciliation with Excel and VBA and cut processing time by 75%." and "There, in three months, we improved processing margins by 15% across the merchant portfolio we optimized, through cost modeling." The profile gives the second figure with "in three months" and "we", so both stay. For the first, the profile has two wordings: the About says "cut processing time by 75%" and the experience entry says "from about four hours to one (75%), and later to thirty minutes"; the page uses the first.
    - "I sat the AFM exam and I’m now preparing for the CAIA." added to the last story paragraph (typographic apostrophe, as in the rest of the file).
    - New `about.honors`: heading "Honors" and one item, name "First Place Overall", issuer "Talavera Valley Hackathon", date "Nov 2026", note copied from the profile’s Honors & Awards entry. Suggested place: after "Licenses and certifications", before the recommendations.
    - Work with me: "They can live in a dashboard your team can open and question." The four "How we work" texts and the language labels are unchanged. Bancomext, volunteering and publications stay out.
  - Recommendations: `about.testimonials.items` holds the owner’s four, in his order, with his text character for character. New `Testimonial` shape: `quote`, `name`, `role`, `relationship`, `date`, `photo` (`path`, `width` 400, `height` 400, `alt` = the name), `profileUrl`, optional `note` ("Translated from Spanish" on one). `lang`, `picked` and the candidates array are gone (review finding 16). New `about.testimonials.profileLabel` for the link on each card.
    - The four photos exist under `public/images/testimonials/` with the expected names; read from the file headers: 400x400, JFIF only, no EXIF segment. Not modified.
    - For site-builder: `Testimonials.astro` still reads `item.lang`, so `npx astro check` reports one error until the component is updated; `about.honors` is not rendered yet.
  - Part 7.
    - `src/content/articles/placeholder-article.md`: `draft: true`, `placeholder: true`, category, three tags, `originalPublication`, cover and `coverAlt`. The lorem ipsum body has two `h2` and one `h3`, paragraphs, a bulleted and a numbered list, bold and italic, a quote, an inline image, a table with right-aligned numbers (made up, and the body says so), an internal and an external link, inline code. The `.gitkeep` of the folder is removed.
    - Images: `public/images/placeholders/project-cover.svg` renamed to `cover.svg` (16:9, palette only) and used as the article’s cover; new `figure.svg` (2:1, palette only) for the inline image.
    - Schema: an article with `placeholder: true` and without `draft: true` fails the build. The cover rule of articles is unchanged: `coverAlt` stays required and not empty, as the contract says, so the placeholder article has a real alt text. The empty-alt allowance stays a projects rule; giving it to articles would need a contract change.
    - `PLACEHOLDER_IMAGES` (`/images/placeholders/`) is exported from `src/site.config.ts` and the schema imports it (review finding 14). `src/lib/projects.ts` still has its own copy, for site-builder to replace with the import.
    - The optimizer’s `cover` and `coverAlt` lines are removed: no page showed the stand-in, and the cover comes back with the first real screenshot.
    - New `articlePages` in `src/site.config.ts`: `index.meta`, `index.heading`, `index.empty`, `page.author`, `page.readingTime`, `page.originalPublication`, `page.tags`, `page.share` (`heading`, `linkedin`, `x`, `copy`, `copied`), `page.back`. Drafts are listed under "Pending owner input".
  - `npm run build` (exit 0). The warning about the empty `articles` collection is gone; no article page exists yet, so the draft is not built:
    ```
    [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    [build] 13 page(s) built in 1.37s
    ```
  - `npx astro check` (exit 1), the one error described above:
    ```
    src/components/Testimonials.astro:21:36 - error ts(2339): Property 'lang' does not exist on type 'Testimonial'.
    Result (58 files):
    - 1 error
    - 0 warnings
    - 0 hints
    ```
  - A temporary copy of the placeholder article without `draft: true` failed the build, then was removed:
    ```
    [InvalidContentEntryDataError] articles → tmp-no-draft data does not match collection schema.
      draft: An article with placeholder: true must also have draft: true, so it is never published.
    ```
  - Search of `dist/` after the final build: 0 files with "lorem", "ipsum" or "dolor sit" (any case), 0 with `#placeholder`, 0 with an em or en dash. `dist/about/index.html` has the two figures and the four recommendations (drawn by the old component, without photos or links); `dist/work-with-me/index.html` has the new sentence.
- [2026-11-29] Owner decisions on Part 5 applied, and Part 6 copy drafted (local only, not committed, not deployed, not reviewed; the copy waits for the owner).
  - Part 5 decisions.
    - `projectPages.page.placeholder` holds the approved line "This project is in construction. The full write-up arrives when it goes live." for site-builder to render on `placeholder: true` entries.
    - The `## The question` section is gone from the seven project bodies. Three sections remain, in the contract's order. The `question` fields are still lorem ipsum, hidden while `placeholder: true`.
    - `projectPages.index.count` holds the count phrase as two templates with `{shown}` and `{total}`: `one` "Showing {shown} of {total} project", `other` "Showing {shown} of {total} projects". The noun follows the total, so `one` applies only when the site has a single project ("Showing 1 of 1 project"); "Showing 1 of 7 projects" is the `other` form.
    - All Part 5 labels are approved: the DRAFT comments are gone from `src/site.config.ts` and the strings are off "Pending owner input".
    - Covers on cards: no field needed. The contract already says a card shows a cover only when it is a real screenshot.
  - Part 6 copy, in the new `src/copy/` folder as typed objects: `about.ts` (`about`), `workWithMe.ts` (`workWithMe`), `contact.ts` (`contact`). Each has `meta.title` and `meta.description` for the layout. All of it is draft and listed under "Pending owner input".
    - About: lead, story (six paragraphs), skills in three groups (tools as `labels.tools` keys, the rest plain text; no levels or ratings), languages, education, credentials, testimonials, CV link from `site.cv`.
    - Testimonials: `about.testimonials.items` holds only recommendations with `picked: true`, so it is empty today and the block must not render. The four candidates sit in the file, quoted as the profile notes have them, with no names.
    - Work with me: three areas, each with problem, deliverable and format, and a closing that opens an email. No prices, terms, client names, results or timelines.
    - Contact: two sentences and three channels built from `site`. No phone, no form.
    - No lorem ipsum on these pages. What is missing is left out and listed as pending.
  - `npm run build` (exit 0): `10 page(s) built`, the seven project pages, the index, the home and the 404; the only warning is the empty `articles` collection. `npx astro check` (exit 0): `Result (44 files): 0 errors, 0 warnings, 0 hints`.
  - Checked: 0 em or en dashes in `src/copy/`, `src/site.config.ts` and `src/content/`; 0 "DRAFT" in `src/site.config.ts`; 0 "The question" in `src/content/`; the three meta descriptions are 148, 138 and 78 characters.
  - Not checked: the three pages do not exist yet, so the copy has not been read in place.
  - For site-builder: `PlaceholderNotice.astro` still types "Placeholder content" and the filter line still shows "3 / 7"; both strings now exist in config. The comment on `projectPages.page.dataNote` now says three body headings.
- [2026-11-28] Part 4 sign-off changes applied, review findings 6 and 8 fixed, and content prepared for Part 5 (local only, not committed, not reviewed).
  - Owner's home copy, now approved (the DRAFT marks are gone from `src/site.config.ts`): project door description is "Have financial data that should be answering more questions? I turn it into analysis, dashboards, models and automated processes. See how I can help, or write to me."; new `home.eyebrow` "Credit & Portfolio Analytics" (site-builder renders it in place of the name above the headline); `site.subline` ends at "...finance automation."; `home.inConstruction.heading` is "What I’m building" with a typographic apostrophe, as in the plan. The key `inConstruction` keeps its name so the home page does not break; `labels.status['in-construction']` stays "In construction".
  - Summaries: the owner's seven provisional summaries are written verbatim. Lengths: optimizer 151, three-statement model 136, credit portfolio analytics 128, Prelegal 136, Reto Financiero 75, trading workstation 124, debt markets 99. None is over 160.
  - `coverAlt` (contract row added by the owner): optional string in the schema; the build fails when a project has `cover` and no `coverAlt`, and when `coverAlt` is empty for a cover outside `/images/placeholders/`. The optimizer has `coverAlt: ""` (its cover is the placeholder image). A `coverAlt` without a `cover` is accepted; the contract does not rule on it.
  - Finding 6: `PLACEHOLDER_LINK` (`'#placeholder'`) is now exported from `src/site.config.ts`; `src/content.config.ts` imports it. `src/components/ProjectActions.astro` line 16 still has its own literal (site-builder's file).
  - Finding 8: `public/images/placeholders/project-cover.svg` has no text now, so no third typeface: the soft line background, the dashed white frame and a larger image icon in violet, centered. Palette colors only. Still 16:9 (viewBox 1600x900, was 1200x675), so it fills a 16:9 cell with no bands and survives a centered crop. Rendered to PNG with `sharp` and viewed.
  - Config for Part 5. `labels.domains`: one name per domain value. New export `projectPages` (typed `ProjectPages`): `index` (`heading`, `intro`, `filters` with `all`, `domain`, `status`, and `empty`) and `page` (`dataNote` heading, `back` link, `closing`: two entries, each `id` of a door, `question`, `link`). The two closing questions and "Data note" are the plan's wording; "Projects", "All projects", "About" and "Work with me" repeat approved labels. Targets chosen: "Hiring for this?" goes to `/about/` (story and CV), "Want this for your team?" goes to `/work-with-me/`. Every string beyond the plan is a draft, under "Pending owner input".
  - Project bodies: unchanged lorem ipsum, `placeholder: true` on all seven; each has the four contract headings in order (checked by script).
  - `npm run build` (final state, exit 0):
    ```
    23:37:15 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    23:37:15 [build] 2 page(s) built in 1.99s
    23:37:15 [build] Complete!
    ```
  - `npx astro check` (exit 0): `Result (29 files): 0 errors, 0 warnings, 0 hints`.
  - Cases, a temporary `zz-broken.md` copied from the optimizer file, one build each, removed after each:
    | Case | Exit | Output |
    |---|---|---|
    | `cover`, no `coverAlt` | 127 | `coverAlt: A project with a cover needs coverAlt (alt text for the image).` |
    | `cover: "/images/projects/x/cover.png"`, `coverAlt: ""` | 127 | `coverAlt: Must not be empty, except for a placeholder image in /images/placeholders/.` |
    | same cover, `coverAlt` with text | 0 | `2 page(s) built` |
  - Built home page read: the subline without "Ex-Nubank, ex-dLocal.", the new door sentence and "What I’m building" are in `dist/index.html`. The eyebrow is not rendered yet (site-builder).
  - For site-builder: render `home.eyebrow`; import `PLACEHOLDER_LINK` from `src/site.config.ts`; pass `coverAlt` as the cover's `alt`; the cover file is now 1600x900.
  - Open: the home section description "What I am building now. ..." now repeats its new title; it was approved as written, so it is unchanged and listed for the owner.
  - Not checked: nothing in a browser; the Pages build with `BASE_PATH`; no page uses `projectPages` or `labels.domains` yet, so only the type check has read them.
- [2026-11-28] Owner decisions applied to the content model, and home page content prepared for Part 4 (local only, not committed, not reviewed).
  - Schema: `tools` enum gains `nextjs`, `typescript`, `fastapi` (contract first, already updated). No other schema change; the `cover` pattern already accepted `.svg`.
  - `portfolio-optimizer.md`: `status: in-construction`; the two `#placeholder` links and the lorem ipsum `dataNote` are removed, because the live rule no longer asks for them and a link that does not exist should not be in the data. Still `featured: true`, `order: 1`, `placeholder: true`. New `cover: "/images/placeholders/project-cover.svg"`. When the app URL exists: add `appUrl` (and `repoUrl`), write the `dataNote`, set `status: live`.
  - Tools: three-statement model `[python, excel]`; Prelegal `[nextjs, typescript, python, fastapi]`; trading workstation `[nextjs, python, fastapi]`; optimizer unchanged `[python, streamlit]`; Reto Financiero, credit portfolio analytics and debt markets stay `[]`.
  - `debt-markets.md`: `domain: credit`. Prelegal already `automation`; `audience: both`, `date: 2026-11-28` and the file names stand as they were.
  - Summary draft from the owner's facts: three-statement model (text under "Pending owner input"). The other six summaries are unchanged.
  - `src/site.config.ts`, three exports now. `site` gains `cv` (`path`, `placeholder`) and `photo` (`path`, `width`, `height`, `alt`). New `labels`: display names for the 15 tools, the three statuses and the four project link buttons. New `home` (typed `Home`): `doors` (two, each `id`, `label`, `description`, `links`), `proof` (`items`, `tools`), `featured` (`heading`, `cta`), `inConstruction` (`heading`, `description`, `cta`), `articles` (`heading`, `cta`). A link is `{ label, href, placeholder? }`; `href` is a root-relative path or a full URL. Kept in one file (about 140 lines), not split.
  - Sources: door labels, door link labels, proof items and the "In construction" and "Latest articles" headings are from PLAN section 2; status labels and button labels from CONTRACTS.md. Proof strip tools are Python, SQL and Excel: all three are in the LinkedIn profile and confirmed by the owner for projects. Every other string is a draft, listed under "Pending owner input".
  - CV: a placeholder PDF, `public/cv/cv-placeholder.pdf` (1,127 bytes, one page, text only: "CV placeholder", that the CV is being prepared, and the LinkedIn URL). Chosen over a `#placeholder` link because PLAN section 2 asks for a placeholder PDF, and because the Hiring door then has a button that works and can be tested under the base path. The file name and `site.cv.placeholder: true` mark it. Written by hand with a one-off node command; no dependency added, no script left.
  - Image: `public/images/placeholders/project-cover.svg` (889 bytes, 1200x675, palette colors only, reads "Image placeholder" and "Screenshot coming soon"). Rendered to PNG with `sharp` and viewed. Its text uses the viewer's system sans-serif, since an SVG shown through `<img>` cannot load the site fonts.
  - Loaded values, read from a temporary endpoint (`src/pages/tmp-content-check.json.ts`, deleted; `dist/` rebuilt without it): 7 projects, all `in-construction`, `audience: both`, `date` 2026-11-28, `placeholder: true`, no links, no `dataNote`; domains portfolio, modeling, credit, automation, education, trading, credit in `order`; tools as listed above; only the optimizer is featured and has a cover. The same file checked at compile time that the tool labels and the schema enum have the same keys (`astro check` with it present: 13 files, 0 errors).
  - `npm run build` (final state, exit 0):
    ```
    22:59:49   ├─ /404.html (+20ms)
    22:59:49   ├─ /index.html (+6ms)
    22:59:49 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    22:59:49 [build] 2 page(s) built in 1.56s
    22:59:49 [build] Complete!
    ```
    `dist/cv/cv-placeholder.pdf` and `dist/images/placeholders/project-cover.svg` are in the output.
  - `npx astro check` (exit 0):
    ```
    Result (12 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - For site-builder: render a project button only when its field exists; no project has a link now, so the featured card has no app or code button, only the link to its page. `home.articles` has nothing to show until Part 7 (0 articles). Projects have no cover alt field in the contract; the placeholder cover is decorative (`alt=""`). The Hiring door CV link has `placeholder: true`.
  - Not done, not checked: no failing-build case was re-run for the enum (unchanged logic); the Pages build with `BASE_PATH`; nothing in a browser (no page uses this content yet).
- [2026-11-28] Part 3 review fixes done locally (not committed, not re-reviewed): A1 and A2 (blocking), A3, A4 and the `..` part of A5.
  - A1: `src/content/projects/three-statement-model.md` now has `tools: []`. The question (is the model built in Excel) stays under "Pending owner input".
  - A2, root cause, proven: Astro parses frontmatter with the `yaml` package (`node_modules/@astrojs/internal-helpers/dist/yaml.js`, `customTags: ["timestamp"]`). Calling its `parseYaml` directly: unquoted `date: 2026-11-28` arrives as a `Date`, quoted `"2026-11-28"` as a string, an empty `date:` as `null`, `date: true` as a boolean. `z.coerce.date()` then runs `new Date(value)`, and `new Date(null)` is 1970-01-01T00:00:00.000Z, `new Date(true)` is 1970-01-01T00:00:00.001Z. So the coercion was the defect, and it was never needed for the normal case.
  - A2, fix: `date` and `updated` (projects) and `date` (articles) use one shared `z.date({ error: "Must be a date written as YYYY-MM-DD, without quotes." })`; `updated` is that plus `.optional()`.
  - Decision: a quoted ISO string (`date: "2026-11-28"`) is no longer accepted. Reason: accepting it needs a second branch (string check plus conversion) for a form no file uses, and the error message tells the author to drop the quotes. Say if quoted dates should work and I will add the branch.
  - A3: both schemas are `z.strictObject`; an unknown key fails the build.
  - A4: required strings (`title`, `summary`, `question`, `category`, `coverAlt`) and the optional `dataNote` use a shared `z.string().trim().min(1)`, message "Must not be empty.". Values are trimmed. `summary` keeps `.max(160)`.
  - A5: the `cover` pattern now rejects a `/../` segment (one negative lookahead). Extensions and file existence left for when the first cover exists.
  - Cases, each a temporary `zz-broken.md` copied from the three-statement file with one change, one `npx astro build` per case, removed after each:
    | Case | Exit | Output |
    |---|---|---|
    | valid content only | 0 | `2 page(s) built` |
    | `date:` empty | 127 | `date: Must be a date written as YYYY-MM-DD, without quotes.` |
    | `date: true` | 127 | same message on `date` |
    | `updated:` empty | 127 | `updated: Must be a date written as YYYY-MM-DD, without quotes.` |
    | `date: "2026-11-28"` (quoted) | 127 | same message on `date` (by decision, above) |
    | `date: 5`, `date: not a date` | 127 | same message on `date` |
    | unquoted `date`, plus `updated: 2026-11-29` and a valid `cover` | 0 | builds |
    | `fetured: true` | 127 | `****: Unrecognized key: "fetured"` |
    | `datanote: "Public data."` | 127 | `****: Unrecognized key: "datanote"` |
    | `title: ""`, `question: "   "` | 127 | `title: Must not be empty.` and `question: Must not be empty.` |
    | `cover: "/images/../../x.png"` | 127 | the existing `cover` message |
    | article, valid | 0 | builds |
    | article, empty `date:`, `category: ""`, unknown key `tag` | 127 | `category: Must not be empty.`, the date message, `****: Unrecognized key: "tag"` |
    Every failure is `[InvalidContentEntryDataError] <collection> → zz-broken data does not match collection schema.` with the file path. Exit 127 is the Windows libuv assertion after the Astro error (review A9).
  - Did not work, still open: an impossible calendar date written unquoted passes. `date: 2026-13-45` builds (exit 0); the YAML parser rolls it over before the schema runs (`parseYaml` returns 2027-02-14 for it, and 2026-03-02 for `2026-02-30`), so the schema receives a valid `Date` and cannot tell. Closing it means reading the raw frontmatter text, which is more machinery than this fix; not done.
  - Cosmetic: for an unknown key Astro prints the field name as `****` (an empty path in bold); the key itself is named in the message.
  - Final state: `npm run build` exit 0 (`2 page(s) built in 1.12s`, `Complete!`); `npx astro check` exit 0 (`Result (12 files): 0 errors, 0 warnings, 0 hints`). `dist/` is a default build, no temporary file in the tree, `git status` lists the same 15 paths as before.
  - Not checked: the failing cases on Linux or in CI, and the Pages build with `BASE_PATH` (no page uses the content yet).
- [2026-11-28] Part 3 (Content model) done locally (not committed, not deployed, not reviewed): schema, seven project files, validation rule.
  - Files: `src/content.config.ts`, `src/content/projects/` (`portfolio-optimizer.md`, `three-statement-model.md`, `credit-portfolio-analytics.md`, `prelegal.md`, `reto-financiero.md`, `trading-workstation.md`, `debt-markets.md`), `src/content/articles/.gitkeep`.
  - API (checked in the installed astro 7.4.13, zod 4.6.7): `defineCollection` from `astro:content`, `glob` from `astro/loaders`, `z` from `astro/zod` (`z` from `astro:content` is deprecated in this version). The entry id is the file name; it is the slug for URLs and for `public/images/projects/<slug>/`.
  - Schema decisions. (1) URL fields accept a full http(s) URL or the literal `#placeholder`; the literal is rejected unless the file has `placeholder: true`. (2) A live project needs `appUrl` or `repoUrl`, and a `dataNote`; `placeholder: true` does not waive this, it only lets the link be `#placeholder` (the stricter reading of the contract rule). (3) Contract type "image" is a string: the root-relative path of a file under `public/images/` (for example `/images/projects/<slug>/cover.png`), rendered with `withBase()`. Astro's `image()` helper was not used because it only takes files under `src/`, and the contract puts images in `public/`. The schema checks the shape of the path, not that the file exists. (4) `featured`, `draft` and `placeholder` are optional in the file and default to `false`. (5) `tools` is required but may be an empty array. (6) `date` and `updated` are `Date` objects.
  - Content: titles and summaries are plain drafts taken from PLAN section 6. Everything else in every file (`question`, the four body sections, the optimizer `dataNote`) is lorem ipsum, so all seven files have `placeholder: true`. None has `draft: true`: in the contract that field hides the entry, which would empty the site. No project has a `cover` yet.
  - `npm run build` (valid content, exit 0):
    ```
    22:26:59 [content] Syncing content
    22:26:59 [WARN] [glob-loader] No files found matching "*.md" in directory "src\content\articles"
    22:26:59 [content] Synced content
    22:27:00 [build] 1 page(s) built in 1.04s
    22:27:00 [build] Complete!
    ```
  - `npx astro check` (exit 0):
    ```
    Result (10 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Broken files (a temporary `zz-broken.md`, one case per build, removed after each). All five builds stopped at content sync:
    ```
    A, live without appUrl or repoUrl:
    [InvalidContentEntryDataError] projects → zz-broken data does not match collection schema.
      status: A live project needs appUrl or repoUrl.
    B, live without dataNote:
      dataNote: A live project needs a dataNote (data source and confidentiality).
    C, "#placeholder" without placeholder: true:
      repoUrl: "#placeholder" is only allowed when placeholder: true. Use the real URL or remove the field.
    D, live with placeholder: true but no link and no dataNote:
      status: A live project needs appUrl or repoUrl.
      dataNote: A live project needs a dataNote (data source and confidentiality).
    E, wrong status, URL without scheme, bare cover file name, summary of 161 characters:
      summary: Too big: expected string to have <=160 characters
      status: Invalid option: expected one of "live"|"in-construction"|"planned"
      appUrl: Must be a full http(s) URL, or "#placeholder" in a file marked placeholder: true.
      cover: Must be a root-relative path to a file in public/images/, for example "/images/projects/<slug>/cover.png".
    ```
    An article without `cover` also failed (`cover: Required`).
  - Did not work as expected: each failing build ended with exit code 127 and `Assertion failed: !(handle->flags & UV_HANDLE_CLOSING), file src/win/async.c (libuv; backslashes in the original), line 94` after the Astro error. That is Node crashing while it shuts down on Windows, after the schema error is already printed. The build still fails (non-zero), but the code is not Astro's own. Not observed on Linux, so the exit code in CI is unverified.
  - Types and loading, proven with a temporary endpoint (`src/pages/tmp-content-check.json.ts`, deleted; `dist/` rebuilt without it): 7 projects and 0 articles loaded; sorted by `order` the ids are portfolio-optimizer, three-statement-model, credit-portfolio-analytics, prelegal, reto-financiero, trading-workstation, debt-markets; every `date` is a `Date`; every body has the four contract headings in order. The same file held a compile-time equality assertion for each field type of both collections, and `astro check` passed with it present (11 files, 0 errors).
  - Empty `articles` collection: the build passes. Two warnings: the glob loader one above on every build, and `[WARN] [content] The collection "articles" does not exist or is empty. Please check your content config file for errors.` when a page calls `getCollection('articles')` (it returns an empty array). Both go away with the Part 7 article. `.gitkeep` keeps the folder in git; without the folder the loader warns that the base directory does not exist (read in the loader source, not run).
  - Guesses and drafts for the owner are listed under "Pending owner input".
  - Not checked: the Pages build with `BASE_PATH` (no page uses the content yet), and the failing builds in CI.
- [2026-11-28] Part 2 review fixes done (owner-approved; local only, not committed, not built or type-checked by me): profile photo optimized and `noindex` flag added.
  - Photo, before: `public/images/profile/profile.jpg` 1,307,441 bytes, 2353x2353, sRGB, baseline JPEG, EXIF 1,010 bytes, XMP 641 bytes, no ICC, no IPTC, no EXIF orientation tag.
  - Photo, after: 107,870 bytes, 800x800, sRGB, progressive JPEG quality 82 (mozjpeg), and sharp metadata reports no EXIF, no XMP, no IPTC and no ICC. Made with a one-off `node -e` command using the `sharp` already in `node_modules` (`.rotate()` before the resize); no dependency added, no script left in the repo. Viewed after writing: upright, no visible artifacts.
  - Original kept untouched at `context/profile-original.jpg` (gitignored, confirmed with `git check-ignore`; SHA-256 matched the tracked file before it was overwritten).
  - `src/site.config.ts`: added `noindex: true` to `site`, with a comment that it becomes `false` at the v1 release (PLAN definition of done). Nothing else changed. The layout (site-builder) renders the meta tag from it.
  - Open: the 1.3 MB original with EXIF and XMP stays in git history (commit `9156ff7`) on the public repo, and the live URL serves it until the new file is pushed. Removing it from history needs a history rewrite and a force push; that is the owner's decision.
- [2026-11-28] Part 2, done, not yet type-checked: created `src/site.config.ts` (export `site`): name, short name, approved headline and subline (PLAN section 2), email, LinkedIn and GitHub URLs, top nav in PLAN section 3 order with root-relative paths and no base prefix. No CTA texts or other copy included; those wait for owner approval. No npm command was run (install in progress), so `astro check` on this file is still pending.

## devops

- [2026-11-29] Part 8, two devops items done locally (not committed, not pushed, not run in CI, not reviewed): keyboard-scrollable Markdown tables, and a documented Lighthouse run.
  - Tables (Part 7 review finding 6). The inline plugin in `astro.config.mjs` now wraps every Markdown table: `<div class="table-scroll" role="region" aria-label="Table" tabindex="0"><table>...</table></div>`. The `table` itself is untouched (no attribute added), so it can go back to `display: table` and keep its role; the `div` is the element meant to scroll. A focusable scroll container needs a role and a name, which is why the three attributes go together. `pre` is unchanged (`<pre tabindex="0">`).
  - Label. A Markdown table has no caption, and its first header cell names the first column, not the table, so the label is the neutral "Table" (constant `tableLabel` at the top of the config). It is copy: content-editor owns the wording. Every table gets the same label.
  - Part 6 review finding 15, both notes applied. The skip for "a path already under the base" is gone: content writes root-relative paths without the base, so there is one way to write a link. A body link that includes the base is now doubled (shown below). The JSDoc type now comes from `@astrojs/markdown-satteri` (`SatteriProcessorOptions`), a direct dependency; nothing imports from `satteri` any more. No dependency added or changed.
  - Proof, with a temporary project file (new file, removed afterwards), Pages build from PowerShell (`SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, exit 0, `16 page(s) built`). Body of the built page:
    ```
    <p>A link to <a href="/portfolio/projects/">the projects</a> and one written with the base, <a href="/portfolio/portfolio/projects/">against the content rule</a>.</p>
    <div class="table-scroll" role="region" aria-label="Table" tabindex="0"><table>
    <thead>
    <tr>
    <th>Scenario</th>
    <th style="text-align: right">Amount</th>
    ...
    </tbody>
    </table></div>
    <pre tabindex="0"><code class="language-python">x = 1
    </code></pre>
    ```
    A second table in the same file got the same wrapper. The config file type-checks on its own (`tsc --checkJs` on `astro.config.mjs`, exit 0).
  - Lighthouse. Command documented in the Commands section of `CLAUDE.md`: `npx --yes lighthouse@13.6.0 <url> --quiet --chrome-flags="--headless=new"` against `npm run preview`, with the installed Chrome. No project dependency; `package.json` and the lockfile are unchanged. Run once, Lighthouse 13.6.0, default mobile emulation, headless Chrome 157, on a Pages-style build served by `astro preview` under `/portfolio/`:

    | Page | Performance | Accessibility | Best practices | SEO |
    |---|---|---|---|---|
    | Home | 100 | 100 | 100 | 66 |
    | Project page (`/projects/portfolio-optimizer/`) | 100 | 100 | 100 | 63 |
    | Sample article (has a table) | 99 | 100 | 100 | 66 |

    Failing accessibility audits: none on the three pages. The only failing SEO audit is "Page is blocked from indexing", which is the `noindex` meta tag, wanted until the release. The Part 8 test (accessibility at least 95 on home and project page) passes on this run.
  - A first run was invalid and is discarded: `dist/` was rebuilt with the default base by the parallel content work while my preview served it under `/portfolio/`, so the stylesheet and images returned 404 and Lighthouse measured an unstyled page (accessibility 95, with "touch targets" failing on the unstyled nav and footer links). The valid run used a private output folder (`astro build --outDir`, `astro preview --outDir`), removed afterwards. The Commands note says how to recognize this case.
  - Final state: temporary file removed, private build folder removed, both preview servers stopped, env vars cleared, `dist/` is a default build (canonical `http://localhost:4321/`).
    ```
    [build] 15 page(s) built in 1.36s
    [build] Complete!
    ```
    `npx astro check` (exit 0):
    ```
    Result (69 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - For site-builder: in `src/styles/prose.css`, move `max-width: 100%` and `overflow-x: auto` from `.prose table` to `.prose .table-scroll` and drop `display: block` from the table. Until then the table still scrolls itself inside the wrapper and the wrapper is a tab stop that scrolls nothing. The wrapper needs a visible focus ring like `pre`.
  - For content-editor: the string "Table" (`tableLabel` in `astro.config.mjs`) is yours to word; tell devops the text. Body links stay root-relative without the base.
  - Lighthouse in CI: not added. I would not make it a gate now: the score depends on the runner's Chrome, it adds a download and about a minute per run to every deploy, and a single score hides what a manual pass finds. If wanted later, a separate non-blocking job on the built artifact is the shape.
  - Open or uncertain.
    - Lighthouse checks only what a machine can: 10 accessibility audits per page are "manual" and many do not apply. A score of 100 is not the keyboard, Safari or screen-reader check of Part 8.
    - The wrapper was not tested with a screen reader or in Safari or Firefox. Each table adds a tab stop and a region named "Table", whether or not it overflows; with several tables on a page the regions share one name.
    - The scores are from one run on this machine; performance varies between runs.
    - Raw HTML `<table>` in a Markdown body was not tested.
- [2026-11-29] Part 5 review findings 10 and 11 fixed in `astro.config.mjs` (local only, not committed, not pushed, not run in CI, not reviewed).
  - What changed. Astro 7 renders Markdown with its own processor (Sätteri); `markdown.rehypePlugins` is deprecated and would need a second Markdown package. The config now passes one inline plugin (18 lines, `markdownFixes`) to `satteri({ hastPlugins })` and sets `markdown.syntaxHighlight: false`.
    - Finding 10: in a Markdown body, an image `src` or a link `href` that starts with one `/` gets the base path in front. Left alone: external URLs, `#` anchors, `mailto:`, protocol-relative `//`, relative paths, and a path already under the base. With the default base `/` it changes nothing.
    - Finding 11: no highlighter runs. A code block is `<pre tabindex="0"><code class="language-python">` (no class on `pre`; `<pre tabindex="0"><code>` when the block names no language); no `style`, no `shiki` or `astro-code` class, no `span` inside. The same plugin sets `tabindex="0"` on `pre`, which Shiki used to add, so the block stays keyboard-scrollable. Inline code is a bare `<code>`.
  - Dependency: `@astrojs/markdown-satteri` pinned at `0.4.10` in `package.json`. It is the package Astro already installs and uses (same version in the lockfile before the change), declared now because the config imports `satteri()` from it. `npm install` reported "up to date, audited 277 packages"; the lockfile diff is one line (the root dependency list). No new package in `node_modules`.
  - Proof, with a temporary project file (no `placeholder` flag, so the body renders whatever the page does with placeholders) holding the cases below, a `python` code block and a block with no language. Pages build from PowerShell (`SITE_URL=https://jluiscb100.github.io`, `BASE_PATH=/portfolio/`, exit 0, `11 page(s) built`), then the body of the built page, in source order:
    ```
    img src="/portfolio/images/placeholders/project-cover.svg"    from /images/placeholders/project-cover.svg
    a href="/portfolio/projects/"                                 from /projects/
    a href="/portfolio/cv/cv-placeholder.pdf"                     from /cv/cv-placeholder.pdf
    a href="/portfolio/projects/"                                 from /portfolio/projects/ (not doubled)
    img src="/portfolio/images/placeholders/project-cover.svg"    from /portfolio/images/... (not doubled)
    a href="https://example.com/a"
    a href="#how-it-works"
    a href="mailto:someone@example.com"
    a href="//example.com/b"
    a href="other/page"
    img src="https://example.com/x.png"
    img src="/images/placeholders/project-cover.svg"              raw HTML <img> in the body: not changed
    a href="/projects/"                                           raw HTML <a> in the body: not changed
    <pre tabindex="0"><code class="language-python">def total(values: list[float]) -&gt; float:
        # a comment
        return sum(values) + 1
    </code></pre>
    <pre tabindex="0"><code>no language
    </code></pre>
    ```
    `style="` attributes in the whole page: 0. Default build of the same file (env vars cleared, exit 0): the first three lines are `/images/placeholders/project-cover.svg`, `/projects/`, `/cv/cv-placeholder.pdf`, unprefixed; every other line identical.
  - Final state: temporary file deleted (it was a new file; no existing content file was touched by me), env vars cleared, `dist/` is a default build (canonical `http://localhost:4321/`, no `zz-tmp`).
    ```
    [build] 10 page(s) built in 1.20s
    [build] Complete!
    ```
    `npx astro check` (exit 0):
    ```
    Result (41 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - For site-builder: the three `!important` rules in `src/styles/prose.css` no longer have anything to override. Selectors that rely on `.astro-code` or `.shiki`, if any, match nothing now; style `pre` and `pre code`. The `pre` keeps its `tabindex`, so it still takes focus.
  - For content-editor: write body images and internal links root-relative (`/images/projects/<slug>/shot.png`, `/projects/`), in Markdown syntax. Raw HTML `<img>` or `<a>` in a body is not rewritten.
  - Open or uncertain.
    - Raw HTML in a body is outside the plugin (shown above). Not needed today; a content rule covers it.
    - A real page whose path starts with the base name (a page `/portfolio/...` on a site served under `/portfolio/`) would be read as already prefixed and left alone. No such page exists or is planned.
    - The exact pin: Astro asks for `^0.4.10`. If a later Astro needs a newer one, bump both together, otherwise npm installs two copies.
    - Only `.md` content was tested. MDX is not installed.
    - Not viewed in a browser, not deployed: the 404 from the review was not replayed in a preview; the proof is the `src` and `href` in the built HTML.
    - While logging this, my insert script first picked up a stale file from an earlier session and put a copy of the old "Part 2 phase C" entry at the top of this section; the copy was removed at once (the section then matched its previous text) and this entry was inserted.
- [2026-11-28] Part 2 review fixes N6 (Commands sentence) and N11 (workflow order) done locally: not committed, not pushed, the reordered workflow has not run yet.
  - `.github/workflows/deploy.yml` (N11): `npm ci` and `npx astro check` now run before `actions/configure-pages`; the build stays after it because it reads `steps.pages.outputs.origin` and `base_path`. Step order in the `build` job: checkout, setup-node, `npm ci`, `npx astro check`, configure-pages, `npm run build`, upload-pages-artifact. Nothing else changed (two lines moved). A Pages problem now fails after install and type check have reported.
  - Validation: parsed with the `yaml` package already in `node_modules` (no install); top-level keys `name`, `on`, `permissions`, `concurrency`, `jobs`; jobs `build`, `deploy`; the seven steps in the order above, with `id: pages` still on the configure-pages step and the build `env` unchanged. Not run in CI: that needs a push. No local build was run (site-builder is the only one building in this round).
  - `CLAUDE.md`, Commands section (N6): one convention for the base path. The sentence now says every internal link and `public/` asset goes through `withBase()` from `src/lib/withBase.ts` with a root-relative path (`withBase('/projects/')`), and not to prefix `import.meta.env.BASE_URL` by hand. Table, env var sentence and PowerShell note unchanged. When I wrote it the helper was still at `src/components/withBase.ts`; the sentence is correct once site-builder finishes the move.
  - `.gitattributes` added with `* text=auto eol=lf`. Cause of the warnings: `core.autocrlf=true` on this machine, with every file LF in the index and in the working tree. Checked with `git ls-files --eol` after adding it: 27 files `i/lf w/lf`, 1 file `i/-text w/-text` (`profile.jpg`, detected as binary), so there is nothing to renormalize and `git status` shows `.gitattributes` only as a new file. Not observed: a commit after the change, to confirm the warnings are gone.
  - Still open from N11: actions pinned to major tags (accepted by the reviewer, unchanged); a push-triggered run with Pages enabled has not been observed.
- [2026-11-28] Part 2 phase C done (repo public, Pages enabled, CI green, site live at the temporary URL; this entry is not committed): https://jluiscb100.github.io/portfolio/
  - Check before publishing: `git ls-tree -r origin/main` lists the same 27 files as phase B; `git log --all --name-only` shows no other path was ever committed. No `context/`, no `.env*`, no build output. A pattern search of the pushed tree for keys, tokens, passwords and phone numbers found nothing. `public/images/profile/profile.jpg` carries EXIF: camera make and model and the capture date; no GPS block.
  - Visibility (owner's decision, this repo only): `gh repo edit Jluiscb100/portfolio --visibility public --accept-visibility-change-consequences`, then `gh repo view --json visibility` gave `{"isPrivate":false,"visibility":"PUBLIC"}`.
  - `gh api -X POST repos/Jluiscb100/portfolio/pages -f build_type=workflow`:
    ```
    {"url":"https://api.github.com/repos/Jluiscb100/portfolio/pages","status":null,"cname":null,"custom_404":false,"html_url":"https://jluiscb100.github.io/portfolio/","build_type":"workflow","source":{"branch":"main","path":"/"},"public":true,"protected_domain_state":null,"pending_domain_unverified_at":null,"https_enforced":true}
    ```
  - CI: `gh workflow run deploy.yml --ref main` started https://github.com/Jluiscb100/portfolio/actions/runs/46221638470 on `6bb078a`, conclusion `success`, first attempt. Job `build` (22s): checkout, setup-node, configure-pages, `npm ci`, `npx astro check`, `npm run build`, upload-pages-artifact all passed. Job `deploy` (14s): deploy-pages passed. From the log:
    ```
    added 276 packages, and audited 277 packages in 4s
    found 0 vulnerabilities
    Result (10 files):
    - 0 errors
    - 0 warnings
    - 0 hints
      SITE_URL: https://jluiscb100.github.io
      BASE_PATH: /portfolio/
    [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    [build] 1 page(s) built in 280ms
    [build] Complete!
    Reported success!
    ```
  - Live checks with `curl` (status, content type, bytes):
    ```
    200 text/html; charset=utf-8 4452B  https://jluiscb100.github.io/portfolio/
    200 text/css; charset=utf-8 9862B  https://jluiscb100.github.io/portfolio/_astro/index.B72OR3Nx.css
    200 font/woff2 25960B  https://jluiscb100.github.io/portfolio/_astro/inter-cyrillic-ext-wght-normal.BOeWTOD4.woff2
    200 font/woff2 18748B  https://jluiscb100.github.io/portfolio/_astro/inter-cyrillic-wght-normal.DqGufNeO.woff2
    200 font/woff2 11232B  https://jluiscb100.github.io/portfolio/_astro/inter-greek-ext-wght-normal.DlzME5K_.woff2
    200 font/woff2 18996B  https://jluiscb100.github.io/portfolio/_astro/inter-greek-wght-normal.CkhJZR-_.woff2
    200 font/woff2 85068B  https://jluiscb100.github.io/portfolio/_astro/inter-latin-ext-wght-normal.DO1Apj_S.woff2
    200 font/woff2 48256B  https://jluiscb100.github.io/portfolio/_astro/inter-latin-wght-normal.Dx4kXJAl.woff2
    200 font/woff2 10252B  https://jluiscb100.github.io/portfolio/_astro/inter-vietnamese-wght-normal.CBcvBZtf.woff2
    200 font/woff2 18940B  https://jluiscb100.github.io/portfolio/_astro/space-grotesk-latin-ext-wght-normal.D9tNdqV9.woff2
    200 font/woff2 22288B  https://jluiscb100.github.io/portfolio/_astro/space-grotesk-latin-wght-normal.BhU9QXUp.woff2
    200 font/woff2 6712B  https://jluiscb100.github.io/portfolio/_astro/space-grotesk-vietnamese-wght-normal.D0rl6rjA.woff2
    200 application/xml 201B  https://jluiscb100.github.io/portfolio/sitemap-index.xml
    200 application/xml 395B  https://jluiscb100.github.io/portfolio/sitemap-0.xml
    200 text/plain; charset=utf-8 23B  https://jluiscb100.github.io/portfolio/robots.txt
    200 image/jpeg 1307441B  https://jluiscb100.github.io/portfolio/images/profile/profile.jpg
    ```
  - HTML: `<title>José Luis Cruz Balderas, CFA</title>`, `<h1>I build the tools finance runs on.</h1>` (equal to `headline` in `src/site.config.ts`), canonical `https://jluiscb100.github.io/portfolio/`. One stylesheet is referenced. The CSS has 10 font `url()`, all under `/portfolio/_astro/`, all 200 (list above). Internal hrefs: `/portfolio/`, `/portfolio/projects/`, `/portfolio/articles/`, `/portfolio/about/`, `/portfolio/work-with-me/`, `/portfolio/contact/`; none outside the base path. Sitemap `<loc>` is `https://jluiscb100.github.io/portfolio/`. `http://` answers 301 to `https://`.
  - Expected 404s: `/portfolio/favicon.ico` (no favicon in `public/` yet) and the five nav targets (pages come in later parts; checked `/portfolio/projects/`).
  - Repo homepage field set to the live URL. Pages settings: `build_type` `workflow`, `https_enforced` true. The `github-pages` environment kept its default branch policy; nothing was changed there.
  - Open: `robots.txt` is served at `/portfolio/robots.txt`. Crawlers only read `robots.txt` at the host root, and `https://jluiscb100.github.io/robots.txt` is 404, so the file has no effect on this temporary URL and the site is indexable by default. It takes effect once the site sits at the root of its own domain; the `Sitemap:` line is added then.
  - Open: the profile photo is 1.3 MB and keeps its EXIF. It is not used on a page yet. Resizing it and stripping the metadata belongs with the page that first shows it; say if devops should own that step.
  - Not checked: the page in a browser at the live URL (curl only; the reviewer covers rendering), and a push-triggered run with Pages enabled (this run was `workflow_dispatch`; the next push to `main` will show it).
- [2026-11-28] Part 2 phase B blocked at Pages (repo created and pushed; site NOT deployed, no live URL): GitHub refuses Pages for a private repo on this account's plan. Repo left private; making it public or changing plan is the owner's decision.
  - `.gitignore`: added `.playwright-mcp/`. `git check-ignore -v` confirms `context/`, `dist/`, `node_modules/`, `.astro/`, `.playwright-mcp/` and `.env` are ignored. Staged list reviewed before committing: 27 files, no secrets, no build output.
  - Local, before the commit: `npm run build` gave `1 page(s) built in 742ms` / `Complete!`; `npx astro check` gave `Result (10 files): - 0 errors - 0 warnings - 0 hints` (this run includes `src/site.config.ts`).
  - Branch renamed `master` to `main`. Initial commit `9156ff7145fda821f37ea2b006a625b14f1930de`, author from the existing git config. Top-level paths: `.claude`, `.github`, `.gitignore`, `CLAUDE.md`, `README.md`, `astro.config.mjs`, `docs`, `package-lock.json`, `package.json`, `public`, `src`, `tsconfig.json`.
  - Repo: https://github.com/Jluiscb100/portfolio, visibility `PRIVATE`, default branch `main`.
  - `gh api -X POST repos/Jluiscb100/portfolio/pages -f build_type=workflow`:
    ```
    {"message":"Your current plan does not support GitHub Pages for this repository.","documentation_url":"https://docs.github.com/rest/pages/pages#create-a-apiname-pages-site","status":"422"}
    gh: Your current plan does not support GitHub Pages for this repository. (HTTP 422)
    ```
  - CI: the push triggered run https://github.com/Jluiscb100/portfolio/actions/runs/46221401471, conclusion `failure`. Cause, from the log: `actions/configure-pages@v6` stopped with `Get Pages site failed. ... Error: Not Found`, because no Pages site exists (the 422 above). Checkout and setup-node passed; `npm ci`, `astro check` and the build were skipped, so the build has not been proven in CI yet. Nothing to fix in the workflow.
  - This entry is committed with `[skip ci]` so the push does not start another run that can only fail.
  - Not done: Pages enablement, a green CI run, live URL checks (HTTP 200, name, CSS, fonts under the base path).
  - To resume once the owner decides (public repo, a paid plan, or another temporary host): `gh api -X POST repos/Jluiscb100/portfolio/pages -f build_type=workflow`, then `gh workflow run deploy.yml`, `gh run watch`, and verify the live URL.
- [2026-11-28] Part 2 phase A done (local setup; nothing committed, no repo, no push, CI not run yet): Astro project written by hand from the official minimal template, static output, TypeScript strict.
  - Files: `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `.github/workflows/deploy.yml`, `public/robots.txt`, `README.md`, `src/pages/index.astro` (template placeholder, site-builder replaces it), Commands section of `CLAUDE.md`. `.gitignore` unchanged (already ignores `node_modules/`, `dist/`, `.astro/`, `.env*`, `context/`; confirmed with `git check-ignore`).
  - Pinned (exact): astro 7.4.13, @astrojs/check 0.9.12, @astrojs/sitemap 3.7.6, typescript 6.0.3, @fontsource-variable/inter 5.3.0, @fontsource-variable/space-grotesk 5.3.0. TypeScript is 6.0.3 and not the latest 7.0.2 because `@astrojs/check` 0.9.12 declares the peer range `^5.0.0 || ^6.0.0`.
  - Config: `site` from `SITE_URL` (default `http://localhost:4321`), `base` from `BASE_PATH` (default `/`). The workflow takes both from `actions/configure-pages` outputs, so no host is hardcoded. `BASE_PATH` always ends with a slash, so links are `${import.meta.env.BASE_URL}path/`.
  - Workflow actions (latest majors, checked against the GitHub releases API today): checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5. Node 24. Steps: `npm ci`, `npx astro check`, `npm run build`, upload, deploy.
  - `npm install`: `added 276 packages, and audited 277 packages in 46s` / `found 0 vulnerabilities`.
  - `npm run build` (defaults):
    ```
    21:32:43 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
    21:32:43 [build] 1 page(s) built in 424ms
    21:32:43 [build] Complete!
    ```
  - `npx astro check`:
    ```
    Result (4 files):
    - 0 errors
    - 0 warnings
    - 0 hints
    ```
  - Build with `SITE_URL=https://jluiscb100.github.io` and `BASE_PATH=/portfolio/` (PowerShell), using a throwaway page that imported the Inter font and linked to `BASE_URL` (page deleted afterwards): sitemap `<loc>https://jluiscb100.github.io/portfolio/</loc>`, font asset `src:url(/portfolio/_astro/inter-cyrillic-ext-wght-normal.BOeWTOD4.woff2)`, link `<a href="/portfolio/">`.
  - Did not work: the same test from Git Bash produced `/C:/Program%20Files/Git/portfolio/...` because Git Bash rewrites a leading `/` in env values into a Windows path. Not a config problem; set `BASE_PATH` from PowerShell (noted in `CLAUDE.md`).
  - These runs predate `src/site.config.ts` (content-editor); it has not been type-checked by me.
  - Open for phase B: create the repo, set Pages `build_type` to `workflow`, rename the local branch `master` to `main` (the workflow triggers on `main`), push, confirm CI and the live URL. `robots.txt` has no `Sitemap:` line because that needs an absolute URL; add it when the final host is decided.

## reviewer

- [2026-11-29] Change review of the menu flash fix, the larger badges and the image rule: PASS. No blocking findings, 4 non-blocking. Report: `docs/reviews/change-2026-11-29-menu-flash.md`. Uncommitted tree on top of `2a1bd2f`, Chromium only.
  - Named test (my method from the final review, my own per-frame sampler): Pages-style build, fresh context per load, cache off, nine page types, 375, 412 and 768. Fixed build, 209 loads (88 at CPU 4x, 36 at CPU 6x on the home and About, 85 on slow 4G): 0 loads with a shift naming `main` or the menu, 0 loads with the menu open in any of 20,996 frames, `main` at 73 in every frame. Control, `HEAD` built from a temporary worktree: 5 of 18 at 4x, 12 of 12 at 6x, 2 of 10 on slow 4G, with `main` going 316 to 73 (0.335 to 0.356).
  - Mechanism cannot race: classic inline script in the head before the stylesheet links and the body, CSS keyed on `.js`, `aria-expanded="false"` in the HTML. Without JavaScript at 375 and 1440: no button, five nav links visible and tabbable. Keyboard unchanged (Enter, Space, Escape returns focus, collapsed links not stops, `aria-current`).
  - Projects filters (beyond the brief, justified): shown from the first frame, list never moved in 18 loads; in the control it jumped 229px in 3 of 12. Without JavaScript: no filters, seven projects.
  - Badges: 120px in the CFA card and 80px in the others at 320, 375, 768 and 1440; files byte-identical, contained, no filter; grid without holes; seal consistent.
  - Run: `npm run build` exit 0 (15 pages), `npx astro check` exit 0 (72 files, 0 errors, 0 warnings, 0 hints), 224 internal references per build all present, Lighthouse 13.6.0 on the home: accessibility 100, layout shift 0.
  - Non-blocking: the Menu button can paint one frame before its label (6 of 124 CPU-throttled loads, one of them at 4x; 36 to 44px, 0.0003 to 0.0012; no content moves); phrases in `docs/CONTRACTS.md`, `CLAUDE.md` and `reviewer.md` beyond the owner's words, for his yes; review file naming in `reviewer.md`; one long comment line. Font-swap shift unchanged: worst 0.037 on Contact, 0.021 on About.
  - Left behind: default build in `dist/`, servers stopped, worktree and private folders removed, no `.playwright-mcp/`, nothing committed.
- [2026-11-29] Final review before the owner's hand checks (the owner's decisions after Part 8): PASS. No blocking findings, 10 non-blocking. Report: `docs/reviews/final-2026-11-29.md`. Reviewed the uncommitted working tree on top of `f5ecf4a`, in Chromium only.
  - Run by the reviewer: `npm run build` exit 0 (15 pages), `npx astro check` exit 0 (72 files, 0 errors, 0 warnings, 0 hints), Pages-style build from PowerShell into a private folder exit 0. Both builds: 199 internal references all under the base and present, `noindex` on the 15 pages, palette only (plus the provided badges and photos), 0 dashes, 0 local paths, "Lorem" only in the sample page and its two cards (Articles index, home). Lighthouse 13.6.0, ten runs: accessibility 100 on the home and on About in every run; the only failing audit is the `noindex` one.
  - Owner message: every item applied as written. "All projects" closes the Articles page under the list and under "Articles are coming soon" (checked with a build without the sample; the file is back with the same SHA-256). The home lists the sample with its "Sample" badge and loses the block when the sample is gone. The three badges are served byte for byte as in `public/`, fitted with `object-fit: contain`, no filter, blend, tint, crop or backdrop; the three "Verify" hrefs equal his URLs character for character (not opened); DELF B2 and PLIUL keep the seal and no link; the three are off "Pending owner input". A shared article uses its cover and `coverAlt` (temporary PNG cover, removed); a stand-in or SVG cover and every other page keep the site image. "Skip to content", "Menu" and the social alt come from `src/site.config.ts`.
  - Image rule, confirmed for the owner: all 13 images under `public/` follow it (folder per type, lowercase kebab-case names that say what or who, no metadata), checked byte by byte: no EXIF, XMP, IPTC, comment, text chunk or editor trace in any PNG, JPEG or SVG. The two favicons sit at the root of `public/`, a sensible exception that the rule should state. The placeholder CV PDF has a title and no other document info.
  - Layout shift, proven and older than this change (finding 1, site-builder): under 896px the first paint can show the mobile menu open, then `main` jumps 242px up when the header script runs (0.335 at 375, 0.275 at 412 by 823, the value the site-builder saw). Cause: the collapsed state depends on an inline module script, which is deferred. With the CPU slowed 4x it happened on 14 of 27 loads across the nine page types at 375 and on 5 of 6 loads of About; with slow 4G alone on 4 of 10; never without throttling and never at 1440. Recommended before the owner's phone checks. A second, small shift (0.018 to 0.025, cold cache) comes from the web fonts swapping in (finding 2).
  - Other findings, by owner. content-editor: a stale comment on `articlePages.index.elsewhere` in `src/site.config.ts`. orchestrator, with the owner's yes: record today's decisions in `docs/CONTRACTS.md` (the cover as share image, "All projects" in both states) and three small additions to the image rule (favicon exception, removing metadata without re-encoding, format headers are not metadata). The owner: approve the three badge alt texts (accurate), and decide the badge size (at 64px the badges are recognisable, not readable).
  - Not covered: Firefox, WebKit, Safari, real phones, screen readers; external URLs; the share card as the platforms draw it.
  - Final state: variables cleared, servers stopped, private build folders removed, no `.playwright-mcp/`, default build in `dist/`, nothing committed.
- [2026-11-29] Part 8 (visual and quality pass) and the owner's decisions after Part 7: PASS. No blocking findings, 14 non-blocking. Report: `docs/reviews/part-8-2026-11-29.md`. Reviewed the uncommitted working tree on top of `9b669c1`, in Chromium only (the owner's scope). The checklist line "Firefox, Safari, a real phone, a screen reader" is not covered by this PASS and stays open with the owner.
  - Run by the reviewer: `npm run build` exit 0 (15 pages), `npx astro check` exit 0 (72 files, 0 errors, 0 warnings, 0 hints), Pages-style build from PowerShell into a private folder exit 0. Both builds: 207 internal references all under the base and present, `noindex` on the 15 pages, palette only, 0 dashes, 0 local paths, "Lorem" only in the Articles index and the sample page. Sitemap 14 URLs, the sample among them. Lighthouse 13.6.0 with the command of `CLAUDE.md`, no console error: home 100/100/100/66, project page 100/100/100/63, About 100/100/100/66, Articles 100/100/100/66, sample article 99/100/100/66 (performance, accessibility, best practices, SEO); the only failing audit is the `noindex` one. The Part 8 test passes.
  - Owner message: every item applied as written, with one to confirm. The AFM sentence is his text, in second place; Agustin Gandara's role and the three labels are exact and sit beside the date; the four quotes equal the Part 7 commit byte for byte in the source and in both built pages, and only `role` and `relationship` changed. Sample article: badge on card and page, the exact notice at the top, listed on Articles, absent from the home. Rule and definition of done updated in `CLAUDE.md`, PLAN and CONTRACTS. Credentials: five cards in the profile's order, data equal to the profile, five neutral seals and no link; the image and "Verify" states work with temporary data (`src/copy/about.ts` restored, same SHA-256; temporary images removed). To confirm: the "All projects" link exists only in the empty state, so the Articles page does not show it while the sample is listed.
  - Social preview: tags complete and consistent on the 15 pages; the image URL is absolute under the site and the base and answers 200; the sample article is `og:type` article; the 404 has no canonical and no `og:url`. The image carries the three approved strings exactly, palette only, one gradient, the favicon monogram, no CFA Institute logo, no metadata.
  - Sweep, nine page types at 320, 375, 768, 1024, 1440: no horizontal scroll, one `h1`, no skipped heading, landmarks complete, every image with alt, focus in document order with a visible ring at 1440 and 375, mobile menu, filters and copy link work by keyboard, no text pair under 4.5 (lowest 4.58), Menu button border 5.42, no target under 24px, transitions off under reduced motion, no horizontal scroll at 200%. Table: a named focusable region that scrolls by keyboard, and a real table with headers in the accessibility tree.
  - Keep or revert: all kept. Home without the sample, the neutral credential state, the wider first card (needs the owner's yes), the stand-in cover rule, the Menu border, `src/lib/social-preview.html` (not served, not bundled; to be named in CONTRACTS), the single social image and its composed alt, the removed base skip, the label "Table".
  - Not changed by the other browsers: `package.json` and the lockfile are unmodified, `node_modules` has no Playwright, no browser binary in the repo.
  - Routed findings. Orchestrator: PLAN state matrix row still says "hidden draft"; name `social-preview.html` in the CONTRACTS folder layout; at the release remove the sample before `noindex`. content-editor: `imageAlt` is not enforced with `image`; the stand-in cover rule as a sentence in CONTRACTS; the small strings never approved ("Skip to content", "Menu", "Table", the social alt). site-builder: drop the `imageAlt = ''` default; faint scroll cue on the right edge; hand copies of three strings in the social image source; a role that breaks at its hyphen. devops: every table is a tab stop named "Table"; Markdown images have no dimensions.
  - Left behind: default build in `dist/`, server stopped, private build folders removed, temporary article removed, no `.playwright-mcp/`.
- [2026-11-29] Part 7 (Articles), the owner changes to the Part 6 copy and the testimonials block: PASS. No blocking findings, 14 non-blocking. Report: `docs/reviews/part-7-2026-11-29.md`. Reviewed the uncommitted working tree on top of `fbef49e`.
  - Run by the reviewer: `npm run build` exit 0 (14 pages), `npx astro check` exit 0 (69 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0 with 177 internal references all under `/portfolio/` and present in `dist/` (no dead internal link left, `/articles/` resolves), sitemap 13 URLs, `noindex` on every page, palette only, 0 dashes, 0 lorem ipsum and 0 matches for the draft slug in both builds. Chromium at 320, 375, 768, 1440 on About, the empty Articles page, the draft article and the index in development (16 loads): no horizontal scroll, one `h1` each. Default build left in `dist/`, servers stopped, temporary article removed.
  - Owner message: every item applied as written. The four quotes equal his text byte for byte in `src/copy/about.ts` and in the built About page (by script), in his order, with names, roles, links and the "Translated from Spanish" note. The four photos in `dist/` are identical to the provided files (SHA-256), 400x400 with no EXIF, shown 64 by 64, round, no crop, no filter, no blend. Figures and the Honors text match the profile and stay within the red lines.
  - Beyond his words, eleven things judged: ten to keep (shortened note, "in three months" and "we", short dates, the relationship line, the CFA row, skills rows, the "All projects" link with his yes, the removed placeholder cover, the renamed image, the role of Agustin Gandara until his title is known), one to move (the AFM sentence, because "that work" now points at the exams).
  - Part 7: index, article page in the contract order (the link back is first, not last), drafts hidden in builds and visible in development, `placeholder: true` without `draft: true` fails the build. A temporary published article appeared on the index, the home, the sitemap and with share URLs under the base. Copy link works by keyboard and announces "Link copied".
  - To route: findings 1, 2, 3, 7, 10, 11 (content-editor), 4, 5, 6, 12, 13 (site-builder), 6 and 14 (devops), 8 and 9 (orchestrator). Six questions for the owner are at the end of the report.
- [2026-11-29] Part 6 (About, Work with me, Contact), the owner decisions on Part 5 and the two devops fixes: PASS. No blocking findings, 19 non-blocking. Report: `docs/reviews/part-6-2026-11-29.md`. Reviewed the uncommitted working tree on top of `2d8f3c2`. The part closes only when the owner approves the copy.
  - Run by the reviewer: `npm run build` exit 0 (13 pages), `npx astro check` exit 0 (58 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0 with every internal `href` and `src` under `/portfolio/` and present in `dist/` except `/portfolio/articles/` (Part 7), sitemap 12 URLs, 0 lorem ipsum, 0 `#placeholder`, 0 dashes, 0 inline styles, only palette colors. Chromium at 320, 375, 768, 1440 on seven pages (28 loads): no horizontal scroll, one `h1` each, no empty elements. Keyboard, headings, link names, mailto and contrast of the new pairs checked.
  - Owner decisions on Part 5: each applied exactly (the line character for character, question as lead under the title, three body sections, ink and white logos, covers only for real screenshots, count phrase, labels approved). Dropping the placeholder cover from the featured card is the right call.
  - Devops fixes: findings 10 and 11 of the Part 5 review closed, verified with a temporary non-placeholder project (Markdown links and images go under the base, external, anchor, mailto and relative ones are left alone, `pre` keeps `tabindex`, no highlighter output). The direct dependency is correct; the plugin is the simplest correct solution, with two small notes.
  - Copy: fact-checked sentence by sentence against the LinkedIn profile notes. Nothing invented, no result, client, number, timeline or advice; the remaining employer details are all on the public profile. Four sentences are flagged as slightly stronger than the source or as engagement terms (review section D). Voice: truthful and plain, but the story is a chronology and is flat without the two figures.
  - Fix before the owner reads and before the commit (finding 1): the "Pending owner input" list still quotes the story with the two removed figures and says the recommendation candidates are in `src/copy/about.ts`.
  - Testimonials block exercised with two temporary items (one without a name, one in Spanish) and removed; it renders nothing while empty.
  - For the owner: eight questions at the end of the review (the copy itself, the two figures, one concrete story, engagement terms on Work with me, recommendations, language levels, the lorem ipsum rule against the Part 7 article, what was left out of About).
  - Left behind: nothing. Temporary files removed, default build in `dist/`, env vars cleared, preview stopped; `git status` and the hashes of all changed files match the snapshot taken at the start, apart from this entry and the review file.
  - Not covered: Firefox, Safari, a real phone, a screen reader, 200% zoom, GitHub Pages itself, the LinkedIn profile online (checked against the local copy).
- [2026-11-28] Part 5 (Projects and project page) and the Part 4 sign-off changes: PASS. No blocking findings, 15 non-blocking. Report: `docs/reviews/part-5-2026-11-28.md`. Reviewed the uncommitted working tree on top of `771c4fb`.
  - Run by the reviewer: `npm run build` exit 0 (10 pages), `npx astro check` exit 0 (41 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0 with every `href`, `src` and font `url()` under `/portfolio/`, sitemap 9 URLs, 0 `#placeholder`, only the 13 palette values in built CSS, HTML and SVG. Chromium at 320, 375, 768, 1440 on the home, the index, the optimizer page and two temporary project pages: no horizontal scroll, one `h1`, no empty element in `main`.
  - Owner's sign-off: every item applied exactly (door sentence, label above the headline, subline, section title with badges unchanged, SQL and Excel icons, `coverAlt` row and rule, Work with me areas in PLAN). The seven summaries are verbatim (compared by script). Nothing added beyond the sign-off.
  - Part 4 findings 1, 4, 5, 6, 7, 8: closed, each re-checked.
  - Part 5: section 4 order holds item by item; action buttons render only for real links, with icon, visible label and `aria-label`; data note, cover, tools and closing doors render conditionally (checked with a `live` project for `hiring` and a `planned` project for `clients`); filters work by mouse and keyboard, keep `aria-pressed`, the status line and the query string in step, ignore unknown values, and without JavaScript the page is the full list. The Status group hidden while one status exists is acceptable. Schema: five `coverAlt` cases behave as the contract says.
  - Builder's risks: (1) confirmed, a root-relative image in a Markdown body 404s under `/portfolio/` (devops, before the first body image); (2) the violet GitHub mark departs from GitHub's logo page, read today (owner's call; YouTube and Streamlit not verified); (3) confirmed, six off-palette Shiki colors reach the HTML of a page with a code block, hidden by the stylesheet (devops: switch highlighting off). None is on the built site today.
  - Findings for site-builder: a local Windows path in its STATUS entry (fix before the commit); the notice text typed in a component; the result line "7 / 7" has no noun; brand marks in violet; cards never show a cover; empty half of the header without a cover; three small code points; closing links lead to the 404 page until Part 6.
  - Findings for content-editor and the orchestrator: `question` is required and nothing reads it; `CONTRACTS.md` folder tree lacks `prose.css`; "About" as the answer to "Hiring for this?"; numeric columns need `---:`.
  - For the owner: publish lorem ipsum pages or only headers; notice wording; brand marks; the `question` field; the draft strings; covers on cards; the result phrase.
  - Left behind: nothing. Temporary files removed, `git status` and the SHA-1 of the 38 changed files equal the snapshot from the start; `dist/` is a default build; env vars cleared; preview stopped; `.playwright-mcp/` deleted.
- [2026-11-28] Part 4 (Home) review: PASS. No blocking findings, 17 non-blocking. Report: `docs/reviews/part-4-2026-11-28.md`. Reviewed the uncommitted working tree on top of `186d500`. The owner's sign-off on the visual direction is still pending.
  - Run by the reviewer: `npm run build` exit 0 (2 pages), `npx astro check` exit 0 (29 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0 with every `href`, `src` and font `url()` under `/portfolio/`; preview in Chromium with 0 failed requests, CV 200 `application/pdf`, photo and cover 200. Widths 320, 375, 768, 1440: no horizontal scroll. Keyboard at 1440 (23 stops, all with a visible ring), mobile menu at 375, JavaScript disabled: pass.
  - Owner decisions: PLAN, CONTRACTS, the schema and the seven project files match them value for value. Contract wording: the three approved clarifications are written as approved; three more sentences (empty required text, unknown fields, file name as slug) and one generalization describe the schema as built and do not overstep in substance, but the owner should confirm them.
  - Design system: only the 13 palette values in the built CSS, two fonts (except Arial inside the placeholder cover SVG), one gradient surface, aqua only on the Live badge, badges as the contract. Contrast measured for every text pair, hover and focus state: lowest 4.71; Live badge ink on aqua 5.35; Planned 5.42; white on the blue door 4.90.
  - Content: career facts match the LinkedIn profile, no employer data, nothing quoted from `context/` beyond the approved headline and subline, 0 dashes, proof strip and chips state nothing unconfirmed. PDF and SVG opened.
  - Exercised with temporary files (three projects, one article, one page; all removed): `ProjectActions` renders the four real links and never a `#placeholder` link; Live and Planned badges; `LatestArticles` with one article.
  - Findings for site-builder: the "In construction" section lists every non-featured project whatever its status (`src/pages/index.astro` line 15); 12 link targets in `main` plus the nav lead to the 404 page until Parts 5 to 7; the CV pill gives a placeholder PDF with no visible mark; square focus ring on rounded cards; the `import.meta.glob` guard in `LatestArticles.astro`; a second `'#placeholder'` literal; letterboxed cover with hard-coded dimensions.
  - Findings for content-editor: Arial in the cover SVG; each door repeats its heading in the next sentence; subline and proof strip state the same three facts; filler summaries.
  - For the orchestrator and the owner: the LinkedIn profile says two projects are published on the site while the site shows them In construction; no alt field for covers in the contract; contract sentences to confirm; the gate questions at the end of the report.
  - Left behind: nothing. `git status` and the SHA-1 of every modified and untracked file equal the snapshot from the start; `dist/` is a default build; env vars cleared; preview stopped; no `.playwright-mcp/`.
  - Not covered: Firefox, Safari, a real phone, a screen reader, 200% zoom (Part 8), the live URL (nothing deployed), the Simple Icons version number.
- [2026-11-28] Part 3 re-review: PASS. Additions and orchestrator edits: PASS. No blocking findings, 4 non-blocking. Report: the "Re-review" section of `docs/reviews/part-3-2026-11-28.md`. Reviewed the uncommitted working tree on top of `fc82292`.
  - Run by the reviewer: `npm run build` exit 0 (2 pages), `npx astro check` exit 0 (12 files, 0 errors, 0 warnings, 0 hints), 17 temporary content files one per build, Pages build from PowerShell exit 0 with the heads of both pages read. Temporary files removed, env vars cleared, `dist/` left as a default build, `git status` unchanged at 15 paths.
  - Closed: A1 (`tools: []`), A2 (empty `date:`, `date: true`, empty `updated:`, a quoted date and `date: 5` all fail with a clear message; a valid file builds), A3 (unknown keys fail in both collections), A4 (empty and blank required strings fail), A5 for `..`, A7 (agent rule 2 matches the contract), B1 (404 page: `noindex`, no canonical; home page: canonical and the site-wide `noindex`).
  - `src/site.config.ts`: no BOM, valid UTF-8, LF, one-line diff (`shortName`); both built pages read "José Luis Cruz Balderas, CFA" with no mojibake.
  - Quoted dates rejected: accepted as a decision.
  - R1, not blocking, content-editor: an impossible unquoted date (`2026-13-45`, `2026-02-30`) is rolled over by the YAML parser and builds as a different valid date. It needs an unusual typo, gives a plausible date and not 1970, and no page prints dates yet. Revisit when dates are first printed (Part 5).
  - Hygiene pass over the 43 files that will be tracked: no BOM, no invalid UTF-8, no CRLF, no private or local paths, no secrets, no commercial plans, no em or en dashes; `context/` ignored and not tracked. R2: line 50 of this file quotes the damaged name on purpose in the site-builder's entry; optional to reword.
  - Still with the orchestrator (R3): A8 contract wording, which can also record that dates are unquoted and unknown keys fail; B5 status line in `CLAUDE.md`; and the article author "Luis Cruz" in `docs/CONTRACTS.md` line 83 against the rule that every version of the name keeps "CFA". Still open as routed: A6, A9, A10, B2, B3, B4.
  - Not covered: a browser in this round, the failing cases on Linux, CI, the live URL (nothing deployed).
- [2026-11-28] Part 3 review: FAIL, 2 blocking findings (both one-line fixes), 8 non-blocking. Owner-approved additions (404 page, PNG favicon, short name, F3 fix) and orchestrator edits: PASS, 5 non-blocking. Report: `docs/reviews/part-3-2026-11-28.md`. Reviewed the uncommitted working tree on top of `fc82292`.
  - Run by the reviewer: `npm run build` exit 0 (2 pages), `npx astro check` exit 0 (12 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0, 13 broken project files one per build, collections read through a temporary endpoint (7 projects, 0 articles, dates are `Date`, four headings in order). Temporary files removed, env vars cleared, `dist/` left as a default build, `.playwright-mcp/` deleted, `git status` unchanged.
  - Part 3 criteria all met; schema matches the contract field by field except dates. Blocking, content-editor: A1 `tools: [excel]` in `three-statement-model.md` has no source (set `[]` or get the owner's confirmation); A2 `z.coerce.date()` lets an empty `date:` or `updated:` build as 1 Jan 1970.
  - The three interpretation calls (placeholder does not waive the live rule, `cover` as a path under `public/images/`, drafts not marked `draft: true`) are all correct against the contract. To route to the orchestrator: A7 reword rule 2 of the content-editor agent file, A8 tighten two contract sentences with the owner's approval.
  - Other guesses (`domain`, `audience`, optimizer `tools`, `date`) are acceptable as flagged placeholders and are all listed under "Pending owner input". No employer data, no dashes, nothing quoted from `context/`, no private paths in the new files.
  - Exit code 127 with the libuv assertion: reproduced with a page that only throws, so it is Node 24.19.0 on Windows closing after any failed build, not the schema. Astro's error prints first and the code is non-zero. Linux exit code not verified (Docker daemon was not running).
  - Additions: header on one row at 12 widths from 320 to 1440px with and without a scrollbar; home link has one accessible name per width, with CFA; `splitName.ts` judged justified; 404 served at deep URLs with all links under the base, `noindex`, not in the sitemap; favicon PNG 96x96 renders the same mark as the SVG. To route to site-builder: B1 the 404 page needs its own `noindex` and no canonical before the site-wide flag is removed; for Parts 4 and 5, never render a `#placeholder` button, no project date for placeholder files, no empty "Latest articles" section.
  - For the owner: tool of the three-statement model; whether the optimizer shows "Live" before its app URL exists; 404 copy; optional phone home screen icon; two contract wording clarifications.
  - Not covered: Firefox, Safari, a physical phone, a real screen reader, 200% zoom, the live URL (nothing deployed).
- [2026-11-28] Part 2 fixes and orchestrator decisions, second review: PASS, no blocking findings, 7 non-blocking. Report: `docs/reviews/part-2-fixes-2026-11-28.md`. Reviewed the uncommitted working tree on top of `5364f78`; git history not reviewed.
  - Run by the reviewer: `npm run build` exit 0, `npx astro check` exit 0 (9 files, 0 errors, 0 warnings, 0 hints), Pages build from PowerShell exit 0 (noindex, favicon, CSS and all links under `/portfolio/`). Env vars cleared, `dist/` left as a default build, `.playwright-mcp/` deleted.
  - Owner items all done as asked: How to work section, noindex with its definition-of-done box, private paths and the commercial row moved to `context/plan-private.md` (ignored, confirmed), photo 800x800 and 107,870 bytes with no metadata segments at byte level, favicon readable at 16px and 32px, `src/lib/` in the contract.
  - Orchestrator decisions judged: the two state matrix rows, the "No prices on the page" wording and the `.gitattributes` ownership are not scope changes; holding N2 for the owner is correct.
  - Fixes N1, N3, N6, N9, N10, N11, N12 confirmed in Chromium at 320, 360, 374, 375, 768 and 1440px, by keyboard and with JavaScript disabled. The home link has one accessible name at each width.
  - To route, ideally before the clean commit: F1 `.gitignore` line 8 still says "private vault" (devops); F2 market note and "December" dates in `docs/PLAN.md` section 6 (orchestrator, owner call). Others: F3 name spans without a separator (site-builder), F4 photo capture date in the devops phase C entry (devops), F5 agent table in `CLAUDE.md` (orchestrator), F6 reordered workflow not yet run in CI (devops), F7 SVG-only favicon (orchestrator).
  - Edited my own first review to drop the commercial plan name (N4) and the capture date (N5).
  - Not covered: Firefox, Safari, a physical phone, a real screen reader, the live URL (nothing deployed).
- [2026-11-28] Part 2 review: PASS, no blocking findings, 13 non-blocking. Report: `docs/reviews/part-2-2026-11-28.md`. Reviewed commit `6bb078a`.
  - Run by the reviewer: `npm run build` exit 0 (`1 page(s) built`), `npx astro check` exit 0 (10 files, 0 errors, 0 warnings, 0 hints), and the Pages build (`SITE_URL`, `BASE_PATH=/portfolio/`): every link, the CSS and all 10 font URLs under `/portfolio/`. `dist/` left as a default build.
  - Success criterion met and checked on the live URL in a browser at 375, 768 and 1440px: Space Grotesk and Inter loaded, palette colors as computed, no horizontal scroll. The repo became public and Pages was enabled while this review was running; CI run 46221638470 is green.
  - Also checked: action versions against the releases API (all current majors), exact dependency pins, palette in the built CSS (13 values, all from CLAUDE.md), contrast, keyboard use of the mobile menu, 320px, and the no-JavaScript fallback (works).
  - To route before Part 4: N1 header wraps at 360px and below (site-builder); N2 five nav links 404 on the public URL with no 404 page (site-builder); N3 no favicon (unowned path, orchestrator); N4 the public repo exposes CLAUDE.md, docs/ and the agent files (orchestrator, confirm with the owner); N5 profile photo is 1.3 MB with EXIF and already public (content-editor).
  - Decisions judged: `withBase.ts` is justified but sits outside the contract layout (N6); scoped tabular figures accepted, the rule needs a line in CLAUDE.md (N7).
  - Not covered: Firefox, Safari, a physical phone, a screen reader, a push-triggered deploy with Pages enabled.
