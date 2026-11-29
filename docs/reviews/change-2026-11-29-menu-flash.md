# Change review · mobile menu flash, badge size, image rule (2026-11-29)

Level: change review. Reviewed the uncommitted working tree on top of `2a1bd2f`, Chromium only.

**Verdict: PASS.** The owner's bar is met: in 209 throttled loads of the fixed build the menu was never rendered open and `main` never moved. The same probe still catches the defect on the committed tree. No blocking findings, 4 non-blocking.

## The named test

Method, as in `final-2026-11-29.md` finding 1: Pages-style build (`SITE_URL`, `BASE_PATH='/portfolio/'`) in a private folder, `astro preview`, fresh browser context per load, cache off, CPU throttling or the DevTools "Slow 4G" profile over the DevTools protocol, buffered `layout-shift` observer with sources. The menu state was sampled by my own script in every animation frame (computed display and box of `#site-menu`, top of `main`, box of the button). Nine page types: home, Projects, a project page, About, Work with me, Contact, Articles, the sample article, 404. Three loads per page and width; ten for About at 375 with 4x; five for the home and About at 375 on slow 4G; six per width for the home and About at 6x.

Fixed build:

| Condition | Width | Loads | Shift naming `main` or the menu | Menu open in any frame | `main` moved |
|---|---|---|---|---|---|
| CPU 4x | 375 | 34 | 0 | 0 | 0 |
| CPU 4x | 412 | 27 | 0 | 0 | 0 |
| CPU 4x | 768 | 27 | 0 | 0 | 0 |
| CPU 6x (home, About) | 375 | 12 | 0 | 0 | 0 |
| CPU 6x (home, About) | 412 | 12 | 0 | 0 | 0 |
| CPU 6x (home, About) | 768 | 12 | 0 | 0 | 0 |
| Slow 4G | 375 | 31 | 0 | 0 | 0 |
| Slow 4G | 412 | 27 | 0 | 0 | 0 |
| Slow 4G | 768 | 27 | 0 | 0 | 0 |
| Total | | 209 | 0 | 0 | 0 |

20,996 frames sampled, none with the menu open. The top of `main` is 73 in every frame of every load. In the first sampled frame of every load `<html>` already has the class, the button is shown with `aria-expanded="false"` and the menu is collapsed.

Control, the committed tree (`HEAD` built from a temporary worktree, removed), same probe, 375 unless noted:

| Condition | Pages | Loads | Menu open, `main` 316 to 73, shift naming `main` |
|---|---|---|---|
| CPU 4x | home, About, Projects | 18 | 5 (0.335 to 0.356) |
| CPU 4x, 768 | About | 3 | 0 (it is a race) |
| CPU 6x | About, Projects | 12 | 12 (up to 0.510 on Projects, menu and filters together) |
| Slow 4G | home, About | 10 | 2 (0.341) |

The three counts agree in every load, fixed and control. The probe detects the defect; the fix removes it.

## The mechanism

It cannot race. Built head, every page: `<meta viewport>`, then a classic inline `<script>` that adds `js` to `<html>`, then the title, metas and the two stylesheet links, then `<body>`. A classic inline script with no stylesheet before it runs while the parser is on that line; the stylesheets block rendering; the button already carries `aria-expanded="false"` in the HTML. So the first paint has the class, the CSS and the attribute. The deferred module script only toggles. This follows from the HTML parsing rules, not from Chromium timing.

- Without JavaScript, 375 and 1440, on the home, About, Projects and the sample article: no class on `<html>`, no visible button of any kind, five nav links visible and reached by Tab in order.
- Keyboard at 375 and 768: Tab goes skip link, name, Menu, then the page (collapsed links are not stops); Enter opens; Tab enters at "Projects"; Escape closes and focus returns to the button; Space opens and closes; Escape when closed does nothing; `aria-controls="site-menu"`; `aria-current="page"` on About; 2px violet focus ring.
- 320, 375, 768, 895: button shown, menu collapsed. 896, 1440: no button, nav in a row. No horizontal scroll.

## Projects filters (beyond the brief)

Verified. Fixed build: the filters are `display: grid` from the first frame and the first project card kept its position in all 18 throttled Projects loads. Control: the list moved down 229px in 3 of 12 loads (0.169). Without JavaScript the block is hidden and all seven projects show. With JavaScript, Enter on "Portfolio" gives "Showing 1 of 7 projects" and `?domain=portfolio`.

The extension is right: same defect class the owner named ("the content must not jump"), same class on `<html>`, four changed lines, logged in STATUS. Next time it should be raised with the orchestrator before the edit, not after.

## Badges

About at 320, 375, 768 and 1440: 120 by 120 in the CFA card, 80 by 80 in the other four, at every width. Plain `<img>`, natural size 400 by 400, `object-fit: contain`, no filter, blend, radius, background or opacity; each badge inside its card. The three served files have the same SHA-256 as `public/images/credentials/` and as `HEAD`. Grid: one column at 320 and 375; three columns at 768 and 1440 with the CFA card over two, rows filled, no holes. The seal is the same 80px circle with a 35px icon in both cards that use it. The three approved alts are in the page.

## Documents

- `docs/CONTRACTS.md`: both approved sentences are there (favicons at the root of `public/`; format headers are not metadata). The cover row says share image, raster, at least 1200px wide.
- `src/copy/about.ts`: DRAFT marks gone from the three alts. "Pending owner input" no longer lists them.
- `CLAUDE.md` and `.claude/agents/reviewer.md`: model per task and the two review levels say what the owner wrote. No agent file pins a model.

## Build and checks

| Check | Result |
|---|---|
| `npm run build` | exit 0, 15 pages |
| `npx astro check` | exit 0, 72 files, 0 errors, 0 warnings, 0 hints |
| Internal links, default and Pages-style build | 224 references each, all under the base, none missing |
| Lighthouse 13.6.0, mobile, home, one run | accessibility 100, layout shift 0, performance 99; only failing audit is `noindex` |
| Changed files | no em dashes, no machine paths, LF endings, `git diff --check` clean |

## Findings (all non-blocking)

1. **The Menu button can paint one frame before its label.** Reproduced: 6 of 124 CPU-throttled loads (1 of 88 at 4x, 5 of 36 at 6x), 0 of 85 on slow 4G. The button goes from 36 to 44px high and the name link moves 2px; score 0.0003 to 0.0012. The site-builder's log says "none at 4x"; I saw one (sample article, 412). It is the document painting as it arrives: `main` is not parsed yet in that frame, so no content moves, and the menu is not open. I do not think a person can see it, and it does not cross the owner's words. A one-line `min-height: 2.75rem` on `.js .menu-toggle` would keep the height and the name still; the button would still widen when the label arrives (not tested). Owner: site-builder, only if the owner wants it. Reproduce: 768, CPU 6x, home, about 20 fresh loads, look for a `layout-shift` entry whose source is `button.menu-toggle`.
2. **Text in the documents beyond the owner's words.** All sensible, each needs his yes. `docs/CONTRACTS.md`: "Removing metadata without re-encoding the image does not count as a change"; "The naming and no-metadata lines apply to them too" (favicons); "only the sample article may use a placeholder image, and it is shared with the site image instead" (cover). `.claude/agents/reviewer.md`: a change review also runs "any specific test the orchestrator names". `CLAUDE.md`: the model choice is logged "with the reason". Owner: orchestrator.
3. **`reviewer.md` still names review files `part-N-YYYY-MM-DD.md` only.** This file does not fit that pattern. Owner: orchestrator.
4. **`src/components/ProjectFilters.astro` line 5:** the comment runs two sentences on one long line. Cosmetic. Owner: site-builder.

## What remains: the font-swap shift (final review, finding 2)

Unchanged and not part of this order. Worst total per page in these 209 loads: Contact 0.037 (at 412), About 0.021, home 0.010, Work with me 0.007, sample article 0.003, the rest under 0.003. All in the "good" band (under 0.1).

## Not covered

Real phones, Firefox, WebKit, a screen reader. A browser older than module scripts (before 2018) would show a Menu button that does nothing; the site-builder logged it and I agree it is not worth handling.

## For the owner

1. Finding 1: leave the one-frame button as it is, or add the one line?
2. Finding 2: yes to the three extra phrases in `docs/CONTRACTS.md` and the two in the team files?
