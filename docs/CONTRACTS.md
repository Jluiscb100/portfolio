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
│  │  └─ placeholders/     neutral images for placeholder content
│  ├─ cv/                  CV PDF
│  ├─ favicon.svg          brand favicon (site-builder)
│  ├─ favicon.png          PNG fallback for browsers without SVG favicon support
│  └─ robots.txt
├─ src/
│  ├─ content/
│  │  ├─ projects/          one .md per project
│  │  └─ articles/          one .md per article
│  ├─ content.config.ts     Zod schemas (this contract)
│  ├─ components/           one component per file
│  ├─ layouts/
│  ├─ lib/                  helpers that are not components (e.g., the base-path helper)
│  ├─ pages/                index, projects/, articles/, about, work-with-me, contact, 404
│  ├─ styles/               tokens.css, global.css
│  └─ site.config.ts        name, links, nav, CTA texts, noindex flag
├─ astro.config.mjs
├─ package.json
├─ CLAUDE.md
└─ README.md
```

## Collection `projects`

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Project name |
| summary | string, max 160 | yes | Card and meta description |
| question | string | yes | The business problem in one sentence |
| domain | enum: portfolio, credit, automation, modeling, education, trading | yes | Filter |
| status | enum: live, in-construction, planned | yes | Badge and filter |
| audience | enum: hiring, clients, both | yes | Which door features it |
| tools | array of enum (python, sql, excel, vba, streamlit, scala, spark, databricks, powerbi, looker, astro, unity) | yes | Tool icons |
| featured | boolean | no | Show on home as featured |
| appUrl | url | no | Open app |
| repoUrl | url | no | View code |
| excelUrl | url | no | Download Excel |
| videoUrl | url | no | Watch video |
| dataNote | string | yes if live | Data source and confidentiality |
| cover | image | no | Card and header image |
| order | number | no | Manual sort |
| date | date | yes | Created |
| updated | date | no | Last update |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | Lorem ipsum content to be replaced before production |

Rule: if `status` is `live`, `appUrl` or `repoUrl` is required and `dataNote` is required. The build fails otherwise, unless `placeholder: true` (then `#placeholder` links are allowed).

Body (Markdown) sections, in this order: `## The question`, `## How it works`, `## What it shows`, `## Limits and next steps`.

## Collection `articles`

Modeled on the owner's v0 article page: category above the title, cover image, date and author, share buttons, tags at the bottom; made more visual (images inside the body are allowed).

| Field | Type | Required | Purpose |
|---|---|---|---|
| title | string | yes | Title |
| summary | string, max 160 | yes | Card and meta description |
| category | string | yes | Shown above the title (e.g., Economy, Technology) |
| cover | image | yes | Header image and card image |
| coverAlt | string | yes | Alt text |
| date | date | yes | Publication date |
| tags | array of string | no | Shown at the bottom |
| originalPublication | string | no | For republished pieces: outlet and date |
| draft | boolean | no | Hide without deleting |
| placeholder | boolean | no | Lorem ipsum article to be removed before production |

Article page: category, title, date, author (Luis Cruz, CFA), reading time, cover, body, tags, share buttons (LinkedIn, X, copy link; plain links, no tracking scripts), link back to Articles.

## Status badges

| status | Label | Style |
|---|---|---|
| live | Live | aqua fill |
| in-construction | In construction | violet outline |
| planned | Planned | gray outline |
