# Contracts · Portfolio site

The binding content contract. Change it only with the owner's approval, then update the schema in `src/content.config.ts` in the same change.

## Folder layout

```
portfolio/
├─ .github/workflows/deploy.yml
├─ docs/                    PLAN.md, CONTRACTS.md, STATUS.md
├─ public/
│  ├─ images/
│  │  ├─ profile/          profile.jpg (owner photo)
│  │  ├─ projects/<slug>/  covers and screenshots per project
│  │  ├─ articles/<slug>/  cover and inline images per article
│  │  ├─ testimonials/     recommenders' photos, 400x400, as provided by the owner
│  │  ├─ credentials/      badge images provided by the owner
│  │  ├─ social/           social preview image (site-builder)
│  │  └─ placeholders/     neutral images for placeholder content
│  ├─ cv/                  CV PDF
│  ├─ favicon.svg          brand favicon (site-builder)
│  ├─ favicon.png          PNG fallback for browsers without SVG favicon support
│  └─ robots.txt
├─ src/
│  ├─ copy/                 page copy for About, Work with me and Contact (content-editor)
│  ├─ content/
│  │  ├─ projects/          one .md per project
│  │  └─ articles/          one .md per article
│  ├─ content.config.ts     Zod schemas (this contract)
│  ├─ components/           one component per file
│  ├─ layouts/
│  ├─ lib/                  helpers that are not components (e.g., the base-path helper); also `social-preview.html`, the source of the social preview image (not served)
│  ├─ pages/                index, projects/, articles/, about, work-with-me, contact, 404
│  ├─ styles/               tokens.css, global.css, prose.css
│  └─ site.config.ts        name, links, nav, CTA texts, noindex flag
├─ astro.config.mjs
├─ package.json
├─ CLAUDE.md
└─ README.md
```

## Image naming

- One folder per type under `public/images/`: `profile`, `testimonials`, `credentials`, `projects/<slug>`, `articles/<slug>`, `social`, `placeholders`. No image sits directly in `public/images/`.
- File names are lowercase kebab-case and say what or who the image is (`laura-smart.jpg`, `cfa-charter.png`), not a camera or export name.
- No metadata in any image (no EXIF, XMP, IPTC or embedded comments). Format headers do not count as metadata: the JFIF header of a JPEG, the pixel density chunk of a PNG, or the `<title>` of an SVG.
- Images the owner provides (recommenders' photos, credential badges) are used as provided: no cropping, recoloring or recompression. Removing metadata without re-encoding the image does not count as a change.
- The two favicons (`favicon.svg`, `favicon.png`) stay at the root of `public/`, where browsers look for them. The naming and no-metadata lines apply to them too.

## Collection `projects`

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Project name |
| summary | string, max 160 | yes | Card and meta description |
| question | string | yes | The business problem in one sentence. Shown as the lead line under the title on the project page |
| domain | enum: portfolio, credit, automation, modeling, education, trading | yes | Filter |
| status | enum: live, in-construction, planned | yes | Badge and filter |
| audience | enum: hiring, clients, both | yes | Which door features it |
| tools | array of enum (python, sql, excel, vba, streamlit, scala, spark, databricks, powerbi, looker, astro, unity, nextjs, typescript, fastapi) | yes | Tool icons |
| featured | boolean | no | Show on home as featured |
| appUrl | url | no | Open app |
| repoUrl | url | no | View code |
| excelUrl | url | no | Download Excel |
| videoUrl | url | no | Watch video |
| dataNote | string | yes if live | Data source and confidentiality |
| cover | image path | no | Card and header image. Cards show it only when it is a real screenshot, not a placeholder image |
| coverAlt | string | yes if cover | Alt text for the cover (empty string only for a decorative placeholder image) |
| order | number | no | Manual sort |
| date | date | yes | The date the project was added to the site |
| updated | date | no | Last update |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | Lorem ipsum content to be replaced before production |

Rule: if `status` is `live`, `appUrl` or `repoUrl` is required and `dataNote` is required; the build fails otherwise. `placeholder: true` does not waive this rule: it only allows the literal `#placeholder` in place of a real URL. A project whose app or repo is not public yet stays `in-construction` and switches to `live` when its URL exists.

Format rules for both collections: an image path is a root-relative path to a file under `public/images/` (for example `/images/projects/<slug>/cover.png`); dates are written unquoted as `YYYY-MM-DD`; required text cannot be empty; unknown or misspelled fields fail the build. The file name is the URL slug.

Body (Markdown) sections, in this order: `## How it works`, `## What it shows`, `## Limits and next steps`. The question is not repeated in the body; it comes from the `question` field.

While a project has `placeholder: true`, its page shows the header (title, summary, status, tools) and one line in place of the lead and the body: "This project is in construction. The full write-up arrives when it goes live." Lorem ipsum from a project file is never shown on the site.

## Collection `articles`

Modeled on the owner's v0 article page: category above the title, cover image, date and author, share buttons, tags at the bottom; made more visual (images inside the body are allowed).

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Title |
| summary | string, max 160 | yes | Card and meta description |
| category | string | yes | Shown above the title (e.g., Economy, Technology) |
| cover | image path | yes | Header image, card image and the preview image when the article is shared. A raster image (not SVG) at least 1200px wide; only the sample article may use a placeholder image, and it is shared with the site image instead |
| coverAlt | string | yes | Alt text |
| date | date | yes | Publication date |
| tags | array of string | no | Shown at the bottom |
| originalPublication | string | no | For republished pieces: outlet and date |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | Marks the sample article: lorem ipsum, shown during the preview with a "Sample" badge on its card and page and the notice "Sample article to preview the layout." at the top. Removed before production |

`draft: true` entries are left out of the built site and shown only in local development (`npm run dev`). While no published article exists, the Articles page shows "Articles are coming soon" and the home shows no articles section. The sample article is the only place lorem ipsum appears on the site.

## Credentials (About page)

Not a collection: a typed list in `src/copy/about.ts`, shown as a grid of badge cards under the heading "Credentials".

| Field | Type | Required | Purpose |
|---|---|---|---|
| name | string | yes | Credential name |
| issuer | string | yes | Issuing body |
| date | string | yes | Month and year, as on the LinkedIn profile |
| image | image path | no | Badge image under `public/images/credentials/`. Without it the card shows a neutral icon |
| imageAlt | string | yes if image | Alt text for the badge |
| verifyUrl | url | no | Public verification page. The "Verify" link renders only when it exists |

A credential without a digital badge has no `image` and no `verifyUrl`. Add a credential only when the owner says so.

Article page: category, title, date, author (Luis Cruz, CFA), reading time, cover, body, tags, share buttons (LinkedIn, X, copy link; plain links, no tracking scripts), link back to Articles.

## Status badges

| status | Label | Style |
|---|---|---|
| live | Live | aqua fill |
| in-construction | In construction | violet outline |
| planned | Planned | gray outline |
