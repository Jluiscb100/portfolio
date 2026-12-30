# Contracts · Portfolio site

The binding content contract. Change it only with the maintainer's approval, then update the schema in `src/content.config.ts` in the same change.

**Updated 21 Dec 2026** from the maintainer's brief. Approved by the maintainer the same day. Part 9 of `docs/PLAN.md` brings the schema in line. **30 Dec 2026** (maintainer): the last section of a project may be titled "Limits" / "Límites".

## Folder layout

```
portfolio/
├─ .github/workflows/deploy.yml
├─ docs/                    PLAN.md, CONTRACTS.md; reviews/ holds one sample review. The working log is in worklog/ (local, not in git)
├─ public/
│  ├─ images/
│  │  ├─ profile/          profile.jpg (maintainer photo)
│  │  ├─ projects/<slug>/  covers and screenshots per project
│  │  ├─ articles/<slug>/  cover and inline images per article
│  │  ├─ testimonials/     recommenders' photos, 400x400, as provided by the maintainer
│  │  ├─ credentials/      badge images provided by the maintainer
│  │  └─ social/           social preview images, one per language (site-builder)
│  ├─ cv/                  CV PDF
│  ├─ favicon.svg          brand favicon (site-builder)
│  └─ favicon.png          PNG fallback for browsers without SVG favicon support
├─ src/
│  ├─ copy/                 page copy, one folder per language: en/, es/ (content-editor)
│  ├─ content/
│  │  ├─ projects/          one .md per project: English text and all shared fields
│  │  ├─ projects-es/       one .md per project, same file name: Spanish text only
│  │  └─ articles/          one .md per article
│  ├─ content.config.ts     Zod schemas (this contract)
│  ├─ components/           one component per file
│  ├─ layouts/
│  ├─ lib/                  helpers that are not components (e.g., the base-path helper); also `social-preview.html`, the source of the social preview image (not served)
│  ├─ pages/                index, projects/, games, articles/, about, work-with-me, contact, each also under /es/; one 404; robots.txt
│  ├─ styles/               tokens.css, global.css, prose.css
│  └─ site.config.ts        name, links, project order, featured project, nav switches, analytics
├─ astro.config.mjs
├─ wrangler.jsonc           Cloudflare Workers: name, folder, 404
├─ package.json
├─ CLAUDE.md
└─ README.md
```

## Languages

- English at the root, Spanish under `/es/` with the same slugs. English is the default and the `x-default` of `hreflang`.
- **Page copy:** `src/copy/en/` and `src/copy/es/` hold the same files, and both follow one shared type. A missing string fails `astro check`; there is no silent fallback to English.
- **Projects:** the English file holds the shared fields (status, tools, links, dates) once. The Spanish file holds only text, so a status or a link cannot differ between languages. A published project without its Spanish file fails the build, and so does one whose area has no name in a language.
- **Copy comes from the maintainer, in both languages.** It is never machine translated or written by the team. A missing string is listed under "Pending maintainer input".
- Text in the other language inside a page (a testimonial, for example) carries its own `lang` attribute.
- **Articles:** none at release. The language rule for articles is decided with the first one; until then an article exists in English only.

## Site configuration

One value each in `src/site.config.ts`:

| Value | Purpose |
|---|---|
| project order | The list of project slugs, in the order shown. Replaces the `order` field |
| featured project | The slug of the project featured on the home. Replaces the `featured` field |
| Games in the nav | Shows or hides the Games entry |
| Articles in the nav | Shows or hides the Articles entry |
| GitHub user URL | The base of every GitHub link on the site, project repos included |
| contact email | Every email link on the site |
| analytics | The Umami site id. Empty: no script loads and the privacy line of the footer does not show |

The site address, the base path and `noindex` are not here: they come from environment variables (Commands in `CLAUDE.md`).

## Image naming

- One folder per type under `public/images/`: `profile`, `testimonials`, `credentials`, `projects/<slug>`, `articles/<slug>`, `social`. No image sits directly in `public/images/`.
- File names are lowercase kebab-case and say what or who the image is (`laura-smart.jpg`, `cfa-charter.png`), not a camera or export name.
- No metadata in any image (no EXIF, XMP, IPTC or embedded comments). Format headers do not count as metadata: the JFIF header of a JPEG, the pixel density chunk of a PNG, or the `<title>` of an SVG.
- Screenshots of a product may be resized, cropped to a cover or converted to a lighter format, never retouched. Data, dates and disclaimers inside them stay legible.
- Images the maintainer provides (recommenders' photos, credential badges) are used as provided: no cropping, recoloring or recompression. Removing metadata without re-encoding the image does not count as a change.
- The two favicons (`favicon.svg`, `favicon.png`) stay at the root of `public/`, where browsers look for them. The naming and no-metadata lines apply to them too.

## Collection `projects`

The English file (`src/content/projects/<slug>.md`) has every field below. The Spanish file (`src/content/projects-es/<slug>.md`) has only `title`, `summary`, `question`, `dataNote`, `disclaimer`, `coverAlt`, `appNote`, the captions and alt texts of the screenshots, and the body, under the same rules.

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Project name |
| summary | string, max 160 | yes | Card and meta description |
| question | string | yes, unless `placeholder: true` | The business problem in one sentence. Shown as the lead line under the title on the project page |
| domain | enum: portfolio, credit, automation, modeling, education, trading | yes | Filter |
| status | enum: live, in-construction, planned | yes | Badge and filter |
| audience | enum: hiring, clients, both | yes | Which door features it |
| tools | array of enum (python, sql, excel, vba, streamlit, scala, spark, databricks, powerbi, looker, astro, unity, nextjs, typescript, fastapi) | yes | Tool icons |
| appUrl | url | no | Open app |
| appNote | string | no | A line next to the open-app button, for example that the app is in another language |
| repo | repository name | no | View code. The URL is built from the GitHub user in the site configuration. Only a public repo |
| excelUrl | url | no | Download Excel |
| videoUrl | url | no | Watch video |
| dataNote | string | yes if live | Data source and confidentiality |
| disclaimer | string | no | Educational disclaimer. Shown above the screenshots, in both languages, in a neutral box. Used when securities or products are named |
| screenshots | list of image, alt and caption | no | Shown under "What it shows", in order. Alt and caption are required |
| cover | image path | no | Card and header image. A real screenshot |
| coverAlt | string | yes if cover | Alt text for the cover |
| date | date | yes | The date the project was added to the site |
| updated | date | no | Last update |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | The full write-up does not exist yet. The page shows the header and the approved line; the body is empty |

Rule: if `status` is `live`, `appUrl` or `repo` is required and `dataNote` is required; the build fails otherwise. An unfinished app is never linked. `placeholder: true` does not waive this rule: it only allows the literal `#placeholder` in place of a real URL. A project whose app or repo is not public yet stays `in-construction` and switches to `live` when its URL exists.

Format rules for both collections: an image path is a root-relative path to a file under `public/images/` (for example `/images/projects/<slug>/cover.png`); dates are written unquoted as `YYYY-MM-DD`; required text cannot be empty; unknown or misspelled fields fail the build. The file name is the URL slug.

Body (Markdown) sections, in this order: `## How it works`, `## What it shows`, `## Limits and next steps`; in Spanish `## Cómo funciona`, `## Qué muestra`, `## Límites y siguientes pasos`. When the write-up has no next steps, the last heading is `## Limits` / `## Límites`, the same choice in both languages. The question is not repeated in the body; it comes from the `question` field.

While a project has `placeholder: true`, its page shows the header (title, summary, status, tools) and one line in place of the lead and the body: "This project is in construction. Come back soon to see how it works." / "Este proyecto está en construcción. Vuelve pronto: aquí verás cómo funciona en cuanto se publique." A `planned` project has its own line: "This project is on its way. Come back soon to see how it works." / "Este proyecto viene en camino. Vuelve pronto: aquí verás cómo funciona en cuanto se publique." Its summary is approved copy, so the project may ship in this state. Project files hold no lorem ipsum.

## Games

Not a collection: a typed list in the page copy, one entry per game, shown as cards on the Games page.

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Name of the game |
| summary | string | yes | Card text |
| status | enum: live, in-construction, planned | yes | Badge |
| languageNote | string | no | Says the language of the game when it differs from the page |

The link or route to a playable game is added to this contract when its brief arrives. A game that is not `live` has no play button.

## Collection `articles`

Modeled on the maintainer's v0 article page: category above the title, cover image, date and author, share buttons, tags at the bottom; made more visual (images inside the body are allowed).

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Title |
| summary | string, max 160 | yes | Card and meta description |
| category | string | yes | Shown above the title (e.g., Economy, Technology) |
| cover | image path | yes | Header image, card image and the preview image when the article is shared. A raster image (not SVG) at least 1200px wide |
| coverAlt | string | yes | Alt text |
| date | date | yes | Publication date |
| tags | array of string | no | Shown at the bottom |
| originalPublication | string | no | For republished pieces: outlet and date |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | Not ready: left out of the built site |

`draft: true` entries are left out of the built site and shown only in local development (`npm run dev`). While no published article exists, the Articles page shows "Articles are coming soon" and the home shows no articles section. No lorem ipsum anywhere.

## Credentials (About page)

Not a collection: a typed list in the About copy, shown as a grid of badge cards under the heading "Credentials".

| Field | Type | Required | Purpose |
|---|---|---|---|
| name | string | yes | Credential name |
| issuer | string | yes | Issuing body |
| date | string | yes | Month and year, as on the LinkedIn profile |
| image | image path | no | Badge image under `public/images/credentials/`. Without it the card shows a neutral icon |
| imageAlt | string | yes if image | Alt text for the badge |
| verifyUrl | url | no | Public verification page. The "Verify" link renders only when it exists |
| nameLang, issuerLang | language code | no | Set when the name or the issuer is in a specific language. The page adds `lang` when it differs from its own |

A credential without a digital badge has no `image` and no `verifyUrl`. Add a credential only when the maintainer says so. Credential names are not translated. The Advanced Financial Modeler (AFM) goes right after the CFA charter. Nothing on the site may suggest that an issuer endorses one of the maintainer's tools.

## Testimonials (About page)

Quoted exactly, in both languages of the site: the English page shows them in English, and the Spanish page keeps them in English too, except the one written in Spanish, which shows its original text there. The approved translation and its note appear only on the English page. `roleLang` is the language of the recommender's role, used like `nameLang` in the credentials.

## Article page

Category, title, date, author (Luis Cruz, CFA, AFM), reading time, cover, body, tags, share buttons (LinkedIn, X, copy link; plain links, no tracking scripts), link back to Articles.

## Status badges

| status | Label (English) | Label (Spanish) | Style |
|---|---|---|---|
| live | Live | Disponible | aqua fill |
| in-construction | In construction | En construcción | violet outline |
| planned | Coming soon | Próximamente | gray outline |
