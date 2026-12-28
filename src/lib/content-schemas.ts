// The content schemas (docs/CONTENT_MODEL.md), with nothing from Astro's build in them, so the same rules run in two places:
// src/content.config.ts, where the build reads every file through them, and the editor (src/admin/content-check.ts), which runs
// them on a post or page when Save is pressed and refuses to save what the build would stop on. Astro's two helpers are passed in:
// `image()` (a file under src/assets) and `reference('authors')`; the editor passes stand-ins that read the path and the slug as text.
import { z } from 'astro/zod';
import { NEWS_TOPIC_KEYS } from './news-signal';
import site from '../data/site.json';
import { APP_TYPE_IDS } from './app-types';
import { LEARN_FORMAT_IDS, LEARN_LEVELS, LEARN_TOOL_IDS, LEARN_TOPIC_IDS } from './learn';
import { sectionsSchema } from './sections';
import { DEFAULT_AUTHOR } from './authors';
import { missingAlt, normaliseFrontMatter } from './front-matter';
import { agentMissing, IMAGE_BY } from './image-credit';
import { seoTitleMax } from './seo';
import { sitePageFields } from './site-pages';

// `.strict()` turns a misspelt field into a readable build error instead of silently dropping it.
//
// Every collection reads its front matter through `frontMatter`: a blank optional field (`cover: ''`, `seoTitle: ''`, `poster:`),
// which is what the admin writes for a box the author cleared, is not set, and an alt text without its picture is dropped
// (src/lib/front-matter.ts). A real picture still needs its alt key: `missingAlt` fails the build with a readable message.
const frontMatter = <T extends z.ZodType>(shape: z.ZodRawShape, schema: T) =>
  z.preprocess(normaliseFrontMatter(shape), schema);

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words joined with hyphens, e.g. "ai-agents"');
const ownerName = z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'use the form "owner/name"');
const isoDate = z.coerce.date({ error: 'use a date like 2026-10-03' });

const seoTitleLimit = seoTitleMax(site.name);

// Optional shorter title for the browser tab, search results and og:title; the page headline and JSON-LD keep `title`.
const seoTitle = z
  .string()
  .min(1)
  .max(seoTitleLimit, `seoTitle is too long: at most ${seoTitleLimit} characters, so "· ${site.name}" still fits in 60`)
  .optional();

export const POST_KINDS = ['news', 'blog', 'vlogs', 'projects', 'repos', 'learn'] as const;
export type PostKind = (typeof POST_KINDS)[number];

/** The five kinds of post, built with the helpers of whoever reads them (the build, or the editor's stand-ins). */
export function postSchemas<R extends z.ZodType, I extends z.ZodType>({
  reference,
  image,
}: {
  reference: (collection: 'authors') => R;
  image: () => I;
}) {
  const common = {
    title: z.string().min(1).max(90),
    seoTitle,
    date: isoDate,
    updated: isoDate.optional(),
    summary: z.string().min(1).max(180),
    tags: z.array(slug).max(6).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // A hover clip for the card (docs/IMAGES.md "Hover clips"): an MP4 under /media/, with a WebM of the same name beside it
    // when there is one. Plays while a reader points at or focuses the card; the cover (or featured image) is the still.
    coverMotion: z
      .string()
      .regex(/^\/media\/[a-z0-9][a-z0-9._/-]*\.mp4$/, 'coverMotion is an MP4 under /media/, e.g. /media/motion/my-post/hover.mp4')
      .optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // The waitlist band for R7 Orbit after the body (src/components/WaitlistForm.astro). Drawn only while the waitlist is on in the
    // site settings; off by default.
    waitlist: z.boolean().default(false),
    readTime: z.number().int().positive().optional(),
    // Who the post is credited to: the slug of a file in src/content/authors/. `prefault` runs the default through `reference`, so an
    // absent field reads as { collection: 'authors', id: 'hunter-newton' }. That the slug exists is checked in lib/content-queries.ts.
    // (The slug is what either helper takes as input: Astro's reference, or the editor's plain string.)
    author: reference('authors').prefault(DEFAULT_AUTHOR as z.input<R>),
    canonicalUrl: z.url().optional(),
    aiAssist: z.enum(['none', 'edited', 'drafted']).optional(),
    // The body written as blocks: the shared library of src/lib/sections/ (docs/SECTIONS.md). Optional: absent or empty, the Markdown
    // under the front matter is the body, as before. A post with blocks must have no Markdown body; a schema does not see the body, so
    // getPosts() checks that rule (bodyConflict in src/lib/content.ts) and the build stops, naming the file.
    sections: sectionsSchema,
  };

  function post(extra: z.ZodRawShape = {}, refine?: (data: Record<string, unknown>, ctx: z.RefinementCtx) => void) {
    const shape = { ...common, ...extra };
    return frontMatter(
      shape,
      z
        .object(shape)
        .strict()
        .superRefine((data, ctx) => {
          missingAlt(data, ctx);
          refine?.(data, ctx);
        }),
    );
  }

  return {
    news: post({
      sourceUrl: z.url(),
      sourceName: z.string().min(1),
      take: z.string().optional(),
      // The kind of news: picks the item's picture (NewsSignal.astro) when it has no `cover` of its own.
      topic: z.enum(NEWS_TOPIC_KEYS).optional(),
      // An object made for this one item (public/media/news/symbols/<symbol>.webp): no two items share a picture.
      symbol: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'a symbol is lowercase words joined by hyphens').optional(),
      // Who made the cover when it is an official image from the announcement (docs/IMAGES.md rule 7): shown on the card as
      // "Image: <name>". Required with a cover on a news item, so an official picture is never shown uncredited.
      coverCredit: z.string().min(1).max(40).optional(),
      // The card's big number when there is no cover (docs/WRITING_GUIDE.md, "Card picture"): a figure from the item's own sourced
      // text, a few characters ("$17.0B", "948"), and `statLabel`, a few words on what it counts.
      stat: z.string().min(1).max(10).optional(),
      statLabel: z.string().min(1).max(40).optional(),
    }, (data, ctx) => {
      if (Boolean(data.stat) !== Boolean(data.statLabel)) {
        ctx.addIssue({ code: 'custom', path: [data.stat ? 'statLabel' : 'stat'], message: 'a card number needs both stat (the number, e.g. $17.0B) and statLabel (what it counts)' });
      }
      if (data.cover && !data.coverCredit) {
        ctx.addIssue({ code: 'custom', path: ['coverCredit'], message: 'name who made the news cover in coverCredit (the company for an official image, Pictor for a Studio scene; shown as "Image: <name>")' });
      }
    }),
    blog: post(
      {
        subtitle: z.string().max(140).optional(),
        series: z.string().optional(),
        seriesOrder: z.number().int().positive().optional(),
        toc: z.boolean().optional(),
        // Optional hero background behind the breadcrumbs and headline: a file under src/assets/, optimised at build time.
        featuredImage: image().optional(),
        featuredImageAlt: z.string().optional(),
        // The credit under the featured image: "Image by <site owner>" unless an agent made it (src/lib/image-credit.ts).
        featuredImageBy: z.enum(IMAGE_BY).default('me'),
        featuredImageAgent: z.string().optional(),
      },
      (data, ctx) => {
        if (data.featuredImage && agentMissing(data)) {
          ctx.addIssue({
            code: 'custom',
            path: ['featuredImageAgent'],
            message: 'featuredImageAgent is required when featuredImageBy is agent (it is shown as "Image by <agent>")',
          });
        }
        if (data.series && data.seriesOrder === undefined) {
          ctx.addIssue({
            code: 'custom',
            path: ['seriesOrder'],
            message: 'seriesOrder is required when series is set',
          });
        }
      },
    ),
    vlogs: post(
      {
        youtubeId: z.string().length(11, 'a YouTube id is 11 characters').optional(),
        videoUrl: z.url().optional(),
        duration: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/, 'use m:ss or h:mm:ss, e.g. "12:48"'),
        poster: z.string().optional(),
        chapters: z
          .array(z.object({ t: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/, 'use m:ss'), title: z.string() }))
          .optional(),
        // A Markdown body's transcript is its `## Transcript` part, which this switch labels.
        transcript: z.boolean().optional(),
        // A vlog written as sections has no Markdown body to hold one: its transcript is this Markdown text, shown folded the same way.
        transcriptText: z.string().optional(),
      },
      (data, ctx) => {
        if (!data.youtubeId && !data.videoUrl) {
          ctx.addIssue({ code: 'custom', path: ['youtubeId'], message: 'set youtubeId or videoUrl' });
        }
        const blocks = (data.sections as unknown[] | undefined)?.length ?? 0;
        if (typeof data.transcriptText === 'string' && data.transcriptText.trim() && !blocks) {
          ctx.addIssue({
            code: 'custom',
            path: ['transcriptText'],
            message:
              'transcriptText is for a vlog written with sections. With a Markdown body, put the transcript under a "## Transcript" heading in the body and set transcript: true',
          });
        }
        if (data.transcript === true && blocks) {
          ctx.addIssue({
            code: 'custom',
            path: ['transcript'],
            message:
              'transcript: true labels the "## Transcript" part of a Markdown body. A vlog written with sections keeps its transcript in transcriptText',
          });
        }
      },
    ),
    projects: post(
      {
        status: z.enum(['idea', 'building', 'shipped', 'paused', 'archived']),
        shareCover: z.boolean().optional(),
        shareImage: z.string().startsWith('/media/').optional(),
        shareImageAlt: z.string().optional(),
        stack: z.array(z.string()).default([]),
        liveUrl: z.url().optional(),
        repoUrl: z.url().optional(),
        repo: ownerName.optional(),
        started: isoDate.optional(),
        shipped: isoDate.optional(),
        role: z.string().optional(),
        trailer: z.object({
          src: z.string().regex(/^\/media\/projects\/[a-z0-9/-]+\.mp4$/),
          poster: z.string().regex(/^\/media\/projects\/[a-z0-9/-]+\.(?:webp|jpg|png|avif)$/),
          captions: z.string().regex(/^\/media\/projects\/[a-z0-9/-]+\.vtt$/),
          note: z.string().trim().min(1),
        }).optional(),
        gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
        timeline: z.array(z.object({ date: isoDate, text: z.string() })).default([]),
        // Playable projects (a game or an app on its own address, or a page of this site). All optional: without playUrl
        // nothing changes.
        playUrl: z
          .union([z.url({ protocol: /^https$/ }), z.string().regex(/^\/(?!\/)[a-z0-9/-]*$/)], {
            error: 'use a full https:// address, or a page of this site such as /ascent/',
          })
          .optional(),
        playMode: z.enum(['embed', 'link']).default('embed'),
        playAspect: z
          .string()
          .regex(/^[1-9]\d{0,2}:[1-9]\d{0,2}$/, 'use width:height, e.g. "16:9"')
          .default('16:9'),
        controls: z.array(z.object({ key: z.string().min(1), action: z.string().min(1) })).default([]),
        playNote: z.string().min(1).max(120).optional(),
        platforms: z.array(z.enum(['desktop', 'mobile'])).default([]),
        // Where this project sits on /apps/: lower comes first; those without it follow, newest first.
        order: z.number().optional(),
        // What it is on /apps/ (the type chip, the filter, the button's word, the structured data). The values are APP_TYPES
        // (src/lib/app-types.ts); a playable project without it is an app.
        appType: z.enum(APP_TYPE_IDS, { error: `use one of: ${APP_TYPE_IDS.join(', ')}` }).optional(),
      },
      (data, ctx) => {
        if (!data.playUrl) {
          const orphan =
            ['controls', 'platforms'].find((k) => (data[k] as unknown[] | undefined)?.length) ??
            (data.playNote ? 'playNote' : undefined) ??
            (data.order !== undefined ? 'order' : undefined) ??
            (data.appType !== undefined ? 'appType' : undefined);
          if (orphan)
            ctx.addIssue({
              code: 'custom',
              path: [orphan],
              message: `${orphan} needs playUrl: it only shows on a playable project`,
            });
        } else if (typeof data.playUrl === 'string' && data.playUrl.startsWith('/') && data.playMode !== 'link') {
          // A page of this site is opened, not embedded in another page of it.
          ctx.addIssue({
            code: 'custom',
            path: ['playMode'],
            message: 'a playUrl on this site opens as a link: add playMode: link',
          });
        }
      },
    ),
    repos: post({
      repo: ownerName,
      homepage: z.url().optional(),
      readme: z.enum(['github', 'local']).default('github'),
      install: z.string().optional(),
      relatedProject: z.string().optional(),
    }),
    // The Learning Hub (docs/LEARNING_HUB.md): basics, tutorials, tips and tool guides. The formats, topics and tools are the
    // registries in src/lib/learn.ts. `checked` and `checkedWith` say when, and with what, the steps or facts were last confirmed.
    learn: post(
      {
        format: z.enum(LEARN_FORMAT_IDS, { error: `use one of: ${LEARN_FORMAT_IDS.join(', ')}` }),
        topics: z
          .array(z.enum(LEARN_TOPIC_IDS, { error: `a topic is one of: ${LEARN_TOPIC_IDS.join(', ')}` }))
          .min(1, 'give the entry at least one topic')
          .max(3, 'three topics at most'),
        tools: z
          .array(z.enum(LEARN_TOOL_IDS, { error: `a tool is one of: ${LEARN_TOOL_IDS.join(', ')} (add a new one in src/lib/learn.ts)` }))
          .max(4, 'four tools at most')
          .default([]),
        checked: isoDate,
        checkedWith: z.string().min(1).max(80, 'checkedWith is at most 80 characters, e.g. "Claude Code, Windows 11"'),
        level: z.enum(LEARN_LEVELS).optional(),
        needs: z.array(z.string().min(1).max(120)).max(8, 'eight things at most in "What you need"').optional(),
        time: z
          .string()
          .regex(/^\d+(–\d+)? (min|h)$/, 'use a number and min or h, e.g. "20 min", "1 h" or "10–15 min"')
          .optional(),
        tool: z.enum(LEARN_TOOL_IDS, { error: `a tool is one of: ${LEARN_TOOL_IDS.join(', ')}` }).optional(),
        sources: z.array(z.object({ title: z.string().min(1).max(140), url: z.url() }).strict()).default([]),
        toc: z.boolean().optional(),
        // The entry's picture, as a blog post's: behind the headline, beside the contents and on its card (docs/LEARNING_HUB.md,
        // "Visuals"). A tip may also have its own illustration, with the same credit and alt rules.
        featuredImage: image().optional(),
        featuredImageAlt: z.string().optional(),
        featuredImageBy: z.enum(IMAGE_BY).default('me'),
        featuredImageAgent: z.string().optional(),
      },
      (data, ctx) => {
        const format = data.format as string;
        if (data.featuredImage && agentMissing(data)) {
          ctx.addIssue({
            code: 'custom',
            path: ['featuredImageAgent'],
            message: 'featuredImageAgent is required when featuredImageBy is agent (it is shown as "Image by <agent>")',
          });
        }
        if (data.featuredImage && !String(data.featuredImageAlt ?? '').trim()) {
          ctx.addIssue({ code: 'custom', path: ['featuredImageAlt'], message: 'featuredImageAlt is required with a featuredImage' });
        }
        for (const key of ['needs', 'time'] as const) {
          if (data[key] !== undefined && format !== 'tutorial') {
            ctx.addIssue({ code: 'custom', path: [key], message: `${key} is for a tutorial only ("What you need" and "Takes about")` });
          }
        }
        if (format === 'tool' && !data.tool) {
          ctx.addIssue({ code: 'custom', path: ['tool'], message: 'a tool guide names its tool in `tool`' });
        }
        if (format !== 'tool' && data.tool) {
          ctx.addIssue({ code: 'custom', path: ['tool'], message: '`tool` is for a tool guide only: tag other entries with `tools`' });
        }
        if ((format === 'basics' || format === 'tool') && !(data.sources as unknown[]).length) {
          ctx.addIssue({ code: 'custom', path: ['sources'], message: `a ${format === 'tool' ? 'tool guide' : 'basics entry'} needs at least one source` });
        }
        if (data.checked instanceof Date && data.checked.getTime() > Date.now()) {
          ctx.addIssue({ code: 'custom', path: ['checked'], message: 'checked is a day that has passed: when the entry was last tried or confirmed' });
        }
      },
    ),
  };
}

// Pages made of blocks (docs/CONTENT_MODEL.md "Pages"): About (src/content/pages/about.md), and the home page, the archives, the
// Apps hub and the tag index (`sitePageFields`, src/lib/site-pages.ts, which also says which page needs which field). The
// blocks are the shared library in src/lib/sections/ (docs/SECTIONS.md): `sectionsSchema` is what any collection attaches to take a `sections` list.
const pageShape = {
  title: z.string().min(1).max(90),
  seoTitle,
  // The meta description (docs/SEO_AND_SHARING.md): 155 characters reads best in search results.
  description: z.string().min(1).max(180),
  sections: sectionsSchema,
  ...sitePageFields,
};
export const pageSchema = frontMatter(pageShape, z.object(pageShape).strict());

// The people and agents a post can be credited to (docs/CONTENT_MODEL.md "Authors"). The file name is the slug; `slug` repeats it
// so the editor can show it, and getAuthors() fails the build if the two differ. A person without `name`, `bio` or `avatar` is
// read from `author` in src/data/site.json, so Hunter's text exists once.
const authorShape = {
  slug,
  kind: z.enum(['person', 'agent']),
  name: z.string().min(1).optional(),
  subtitle: z.string().min(1).max(60).optional(),
  bio: z.string().min(1).optional(),
  avatar: z.string().optional(),
  // What the avatar shows, for a picture that is more than a mark (docs/TEAM.md, "Avatars (to do)"). Read where the avatar is shown
  // large (the author's page, the Team block); in a byline the picture sits beside the name and stays decorative.
  avatarAlt: z.string().min(1).optional(),
};
// `note` was the agent's footer note, removed on 2026-10-21 (docs/DECISIONS.md). An old author file that still has one builds:
// the key is dropped before the strict check, and nothing reads it.
const withoutRetiredNote = (data: unknown) => {
  if (!data || typeof data !== 'object' || Array.isArray(data) || !('note' in data)) return data;
  const rest: Record<string, unknown> = { ...data };
  delete rest.note;
  return rest;
};
const normaliseAuthor = normaliseFrontMatter(authorShape);
export const authorSchema = z.preprocess(
  (data: unknown) => normaliseAuthor(withoutRetiredNote(data)),
  z
    .object(authorShape)
    .strict()
    .superRefine((data, ctx) => {
      if (data.kind !== 'agent') return;
      for (const key of ['name', 'bio'] as const) {
        if (!data[key])
          ctx.addIssue({
            code: 'custom',
            path: [key],
            message: `${key} is required for an agent (only a person is read from site.json)`,
          });
      }
    }),
);
