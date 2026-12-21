// Content collections. The schema mirrors docs/CONTRACTS.md field for field:
// change the contract first (maintainer approval), then this file.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PLACEHOLDER_LINK } from './site.config';

const linkFields = ['appUrl', 'repo', 'excelUrl', 'videoUrl'] as const;

// Contract type "url". The literal "#placeholder" also parses here; the
// projects rule below rejects it unless the file has `placeholder: true`.
const link = z
  .string()
  .refine((value) => value === PLACEHOLDER_LINK || z.httpUrl().safeParse(value).success, {
    error: `Must be a full http(s) URL, or "${PLACEHOLDER_LINK}" in a file marked placeholder: true.`,
  });

// Contract type "image". Images live in public/images/, so the value is the
// root-relative path of the file ("/images/projects/<slug>/cover.png") and
// pages render it with withBase().
const image = z.string().regex(/^(?!.*\/\.\.\/)\/images\/.+\.(avif|jpe?g|png|svg|webp)$/, {
  error: 'Must be a root-relative path to a file in public/images/, for example "/images/projects/<slug>/cover.png".',
});

// Contract type "string", when required: blank text is not a value.
const text = z.string().trim().min(1, { error: 'Must not be empty.' });

// Contract type "repository name": the URL is built from the GitHub user in
// site.config.ts. "#placeholder" follows the same rule as in a link.
const repo = z
  .string()
  .refine((value) => value === PLACEHOLDER_LINK || /^[A-Za-z0-9._-]+$/.test(value), {
    error: 'Must be the name of a repository, not a URL.',
  });

// Contract type "date". YAML turns an unquoted 2026-11-28 into a Date before
// the schema runs, so the plain date type is enough. z.coerce.date() is not
// used: it runs new Date(value), which turns an empty field (null) or `true`
// into 1970-01-01.
const date = z.date({ error: 'Must be a date written as YYYY-MM-DD, without quotes.' });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .strictObject({
      title: text,
      summary: text.max(160),
      question: text.optional(),
      domain: z.enum(['portfolio', 'credit', 'automation', 'modeling', 'education', 'trading']),
      status: z.enum(['live', 'in-construction', 'planned']),
      audience: z.enum(['hiring', 'clients', 'both']),
      tools: z.array(
        z.enum([
          'python',
          'sql',
          'excel',
          'vba',
          'streamlit',
          'scala',
          'spark',
          'databricks',
          'powerbi',
          'looker',
          'astro',
          'unity',
          'nextjs',
          'typescript',
          'fastapi',
        ]),
      ),
      appUrl: link.optional(),
      appNote: text.optional(),
      repo: repo.optional(),
      excelUrl: link.optional(),
      videoUrl: link.optional(),
      dataNote: text.optional(),
      disclaimer: text.optional(),
      screenshots: z.array(z.strictObject({ image, alt: text, caption: text })).optional(),
      cover: image.optional(),
      coverAlt: z.string().trim().optional(),
      date,
      updated: date.optional(),
      draft: z.boolean().default(false),
      placeholder: z.boolean().default(false),
    })
    .superRefine((project, ctx) => {
      if (!project.placeholder) {
        for (const field of linkFields) {
          if (project[field] === PLACEHOLDER_LINK) {
            ctx.addIssue({
              code: 'custom',
              path: [field],
              message: `"${PLACEHOLDER_LINK}" is only allowed when placeholder: true. Use the real URL or remove the field.`,
            });
          }
        }
      }
      if (!project.placeholder && !project.question) {
        ctx.addIssue({
          code: 'custom',
          path: ['question'],
          message: 'Only a file marked placeholder: true may leave out the question.',
        });
      }
      if (project.cover && !project.coverAlt) {
        ctx.addIssue({
          code: 'custom',
          path: ['coverAlt'],
          message: 'A project with a cover needs coverAlt (alt text for the image).',
        });
      }
      if (project.status !== 'live') return;
      if (!project.appUrl && !project.repo) {
        ctx.addIssue({
          code: 'custom',
          path: ['status'],
          message: 'A live project needs appUrl or repo.',
        });
      }
      if (!project.dataNote?.trim()) {
        ctx.addIssue({
          code: 'custom',
          path: ['dataNote'],
          message: 'A live project needs a dataNote (data source and confidentiality).',
        });
      }
    }),
});

// The Spanish text of a project, in the file with the same name. Shared fields
// (status, tools, links, dates) live only in the English file. The rules that
// need both files are checked where the pages are built (src/lib/).
const projectsEs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects-es' }),
  schema: z.strictObject({
    title: text,
    summary: text.max(160),
    question: text.optional(),
    dataNote: text.optional(),
    disclaimer: text.optional(),
    coverAlt: z.string().trim().optional(),
    appNote: text.optional(),
    // In the order of the English list, which holds the image paths.
    screenshots: z.array(z.strictObject({ alt: text, caption: text })).optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z
    .strictObject({
      title: text,
      summary: text.max(160),
      category: text,
      cover: image,
      coverAlt: text,
      date,
      tags: z.array(z.string()).optional(),
      originalPublication: z.string().optional(),
      draft: z.boolean().default(false),
      placeholder: z.boolean().default(false),
    }),
});

export const collections = { projects, projectsEs, articles };
