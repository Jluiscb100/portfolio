// Content collections. The schema mirrors docs/CONTRACTS.md field for field:
// change the contract first (owner approval), then this file.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PLACEHOLDER_IMAGES, PLACEHOLDER_LINK } from './site.config';

const linkFields = ['appUrl', 'repoUrl', 'excelUrl', 'videoUrl'] as const;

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
      question: text,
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
      featured: z.boolean().default(false),
      appUrl: link.optional(),
      repoUrl: link.optional(),
      excelUrl: link.optional(),
      videoUrl: link.optional(),
      dataNote: text.optional(),
      cover: image.optional(),
      coverAlt: z.string().trim().optional(),
      order: z.number().optional(),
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
      // coverAlt goes with cover. Empty alt text marks a decorative image, and
      // the only decorative covers are the ones in public/images/placeholders/.
      if (project.cover && project.coverAlt === undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['coverAlt'],
          message: 'A project with a cover needs coverAlt (alt text for the image).',
        });
      }
      if (project.cover && project.coverAlt === '' && !project.cover.startsWith(PLACEHOLDER_IMAGES)) {
        ctx.addIssue({
          code: 'custom',
          path: ['coverAlt'],
          message: `Must not be empty, except for a placeholder image in ${PLACEHOLDER_IMAGES}.`,
        });
      }
      if (project.status !== 'live') return;
      if (!project.appUrl && !project.repoUrl) {
        ctx.addIssue({
          code: 'custom',
          path: ['status'],
          message: 'A live project needs appUrl or repoUrl.',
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
    })
    .superRefine((article, ctx) => {
      // `placeholder: true` marks the sample article, the only one that may show
      // a stand-in image. The check covers the cover; images inside the body
      // are not seen by the schema.
      if (!article.placeholder && article.cover.startsWith(PLACEHOLDER_IMAGES)) {
        ctx.addIssue({
          code: 'custom',
          path: ['cover'],
          message: `An image in ${PLACEHOLDER_IMAGES} is only allowed in the sample article (placeholder: true). Use the article's own cover.`,
        });
      }
    }),
});

export const collections = { projects, articles };
