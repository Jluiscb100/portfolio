# Status · Portfolio site

One section per agent; append only to your own. Newest entry first. Format: `- [YYYY-MM-DD] <status>: <detail>`.
How to append: read the file, insert after this header, write it back. Never use a string-replacement substitution on this file.

---

## Orchestrator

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
- Projects index and project page copy, drafts in `src/site.config.ts`, to approve or rewrite:
  - Domain names for the filter: "Portfolio", "Credit", "Automation", "Modeling", "Education", "Trading".
  - Filter labels: "All", "Domain", "Status".
  - Projects index intro: "Every project has its own page, with the question behind it, how it works and what it leaves out."
  - Message when no project matches the filters: "No projects match these filters yet."
  - Closing questions on a project page (wording from the plan): "Hiring for this?" links to About with the label "About"; "Want this for your team?" links to Work with me with the label "Work with me". The targets and link labels are the draft part.
  - Taken from the plan or from approved labels, listed so the owner sees them: index heading "Projects", data note heading "Data note", back link "All projects".
- Home page, one thing to look at (approved as written, so not changed): the section title "What I’m building" is followed by the description "What I am building now. Each project goes live when you can open it.", which repeats the title.
- New CV PDF (being prepared from the final LinkedIn profile). Until then `public/cv/cv-placeholder.pdf` stands in: one page that says it is a placeholder and points to LinkedIn.
- Real articles (owner decides later; v1 uses one placeholder).
- Which LinkedIn recommendations go on the site, and the recommenders' names as they appear on LinkedIn.

## site-builder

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
  - Screenshots (final state, full page) in `C:\Users\LUISCR~1\AppData\Local\Temp\claude\7584ff6a58fdf9fc\780212b4-88ea-457e-9f23-a1a6c54d8cd7\scratchpad\part5\`: `home-1440.png`, `home-375.png`, `projects-1440.png`, `projects-375.png`, `project-1440.png`, `project-375.png`, `project-full-1440.png` (temporary project 1), plus `filters-empty-1440.png` and `card-focus-1440.png`.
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
