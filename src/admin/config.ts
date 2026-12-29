// The Decap CMS configuration for /admin: one collection per content kind (blog, news, vlogs, projects, repos, learn). Each one
// mirrors its schema in src/content.config.ts, which is strict: a field written here that the schema does not know fails
// the build, and a required schema field that is missing here makes every new post fail. Field names are the schema's
// own, and config.vitest.ts reads the real schema to keep the two in step, so change them together.
import type { CmsCollection, CmsConfig, CmsField } from 'decap-cms-core';
import { NEWS_TOPICS } from '../lib/news-signal';
import site from '../data/site.json';
import { APP_TYPES, APP_TYPE_IDS, DEFAULT_APP_TYPE } from '../lib/app-types';
import {
  LEARN_FORMAT_IDS,
  LEARN_FORMATS,
  LEARN_LEVELS,
  LEARN_TOOL_IDS,
  LEARN_TOOLS,
  LEARN_TOPIC_IDS,
  LEARN_TOPICS,
  LEVEL_LABEL,
} from '../lib/learn';
import { ARTICLE_COMPONENT_NAMES } from '../lib/article-component-names';
import { IMAGE_LIBRARY } from '../lib/media-rules.mjs';
import { seoTitleMax } from '../lib/seo';
import { pageCollections } from './pages';
import { sectionsField } from './sections-config';
import { agentNameOptions, authorOptions, DEFAULT_AUTHOR } from './authors';
// ---- Site settings (src/admin/settings.ts) ----
import { settingsCollections } from './settings';
// ---- end site settings ----

// ---- Where the live admin signs in (edit here; the Cloudflare steps are in docs/DEPLOY_CLOUDFLARE.md) -----------------------

/** The GitHub repository the posts are committed to, `owner/name`. Taken from `git remote get-url origin`. */
export const CMS_REPO = 'EOSHunter/r7-orbit-site';
/** The branch posts are published to. Cloudflare Pages deploys it as the production site. */
export const CMS_BRANCH = 'main';
/**
 * The address of the OAuth Worker in workers/cms-auth/ that signs the author in to GitHub (it serves /auth and
 * /callback). No trailing slash. A PLACEHOLDER until that Worker is deployed there: change it if it lives elsewhere.
 * A build can override it with PUBLIC_CMS_AUTH_URL (and PUBLIC_CMS_REPO / PUBLIC_CMS_BRANCH for the other two).
 */
export const CMS_AUTH_URL = 'https://cms-auth.r7orbit.io';

export interface AdminEnv {
  /** `npm run dev`: edit the files on disk through the local proxy (`npm run cms`), no sign-in. */
  local: boolean;
  /** `owner/name` of the GitHub repository the posts are committed to. */
  repo: string;
  branch: string;
  /** Base URL of the OAuth Worker that signs the author in to GitHub (see CMS_AUTH_URL). Unused when `local`. */
  authUrl?: string;
}

// ==== Images: where uploads go (docs/IMAGES.md) ===================================================================================
// The author never types a folder: each image field and block writes to the folder for where it is used, and the file is
// named by Decap's `slug` setting in buildConfig (lowercase, hyphens, no spaces or accents).
// A collection-level folder must start with "/": without it Decap reads it relative to the post's own file.
//
// Two homes, matching how the site uses images:
// - src/assets/blog/   optimised by Astro at build (several widths, AVIF and WebP). Blog featured image (written relative to the
//                      post, because Astro's image() needs that) and every picture inside a blog body (Image, Image gallery
//                      blocks: written /src/assets/blog/x.jpg, which Figure and ImageRow resolve).
// - public/media/<kind>/  served as a plain file at /media/<kind>/x.jpg: covers, posters, gallery shots, pictures in the body of
//                      news, vlogs, projects and repos. These are strings in the schema that cards and share images read
//                      as they are, so they cannot be optimised by Astro; scripts/media.mjs resizes them in the build output.
// The top-level media_folder (public/media) is the library the editor's "Media" tab opens.
export const MEDIA_FOLDER = 'public/media';
export const PUBLIC_FOLDER = '/media';
export const FEATURED_MEDIA_FOLDER = '/src/assets/blog';
export const FEATURED_PUBLIC_FOLDER = '../../assets/blog';
/** Pictures inside a blog body: stored in src/assets/blog, written as /src/assets/blog/x.jpg. */
export const BLOG_BODY_MEDIA_FOLDER = '/src/assets/blog';
/** A Learning Hub entry's picture, made in R7 Orbit Studio: optimised at build time like a blog post's. */
export const LEARN_FEATURED_MEDIA_FOLDER = '/src/assets/learn';
export const LEARN_FEATURED_PUBLIC_FOLDER = '../../assets/learn';
export const BLOG_BODY_PUBLIC_FOLDER = '/src/assets/blog';

/** The upload folder of a content kind (or page group): `/public/media/<name>`, written as `/media/<name>/x.jpg`. */
export const mediaFolders = (name: string) => ({
  media_folder: `/${MEDIA_FOLDER}/${name}`,
  public_folder: `${PUBLIC_FOLDER}/${name}`,
});

const IMAGE_FORMATS_HINT = 'JPG, PNG, WebP, AVIF or SVG. A large photo is fine: the site resizes it when it builds.';

// The same rules as the checks in src/content.config.ts, as [regex, message] pairs for Decap's `pattern`.
const TAG_PATTERN: [string, string] = [
  '^[a-z0-9]+(-[a-z0-9]+)*$',
  'Lowercase words joined with hyphens, e.g. ai-agents',
];
const TITLE_PATTERN: [string, string] = ['^.{1,90}$', 'Required, 90 characters at most'];
const SEO_TITLE_MAX = seoTitleMax(site.name);
const SUBTITLE_PATTERN: [string, string] = ['^.{1,140}$', '140 characters at most'];
const SUMMARY_PATTERN: [string, string] = ['^.{1,180}$', 'Required, one line, 180 characters at most'];
const URL_PATTERN: [string, string] = ['^https?://\\S+$', 'A full address, starting with https://'];
const OWNER_NAME_PATTERN: [string, string] = [
  '^[\\w.-]+/[\\w.-]+$',
  'Use the form owner/name, e.g. EOSHunter/r7-orbit-site',
];
/** A play address: another site (https) or a page of this one (/ascent/). */
const PLAY_URL_PATTERN: [string, string] = [
  '^(https://\\S+|/(?!/)[a-z0-9/-]*)$',
  'A full address starting with https://, or a page of this site such as /ascent/',
];
const PLAY_ASPECT_PATTERN: [string, string] = ['^[1-9]\\d{0,2}:[1-9]\\d{0,2}$', 'Use width:height, e.g. 16:9 or 4:3'];
const PLAY_NOTE_PATTERN: [string, string] = ['^.{1,120}$', '120 characters at most'];
const YOUTUBE_ID_PATTERN: [string, string] = [
  '^[\\w-]{11}$',
  'A YouTube id is exactly 11 characters (letters, digits, - and _), not the whole link',
];
const TIMESTAMP_PATTERN: [string, string] = ['^(\\d+:)?\\d{1,2}:\\d{2}$', 'Use m:ss or h:mm:ss, e.g. 12:48'];

const field = (f: Record<string, unknown>) => f as unknown as CmsField;

/** A date written as 2026-10-03, which is what the schema's `z.coerce.date()` reads. */
const dateField = (name: string, label: string, extra: Record<string, unknown> = {}) =>
  field({
    name,
    label,
    widget: 'datetime',
    format: 'YYYY-MM-DD',
    date_format: 'YYYY-MM-DD',
    time_format: false,
    picker_utc: true,
    ...extra,
  });

const urlField = (name: string, label: string, hint: string, required = false) =>
  field({ name, label, widget: 'string', required, pattern: URL_PATTERN, hint });

const repoField = (name: string, label: string, hint: string, required: boolean) =>
  field({ name, label, widget: 'string', required, pattern: OWNER_NAME_PATTERN, hint });

// `media_library` carries the upload size limit (src/lib/media-rules.mjs), which Decap only reads on the widget.
const imageField = (name: string, label: string, hint: string, extra: Record<string, unknown> = {}) =>
  field({
    name,
    label,
    widget: 'image',
    choose_url: false,
    required: false,
    hint,
    media_library: IMAGE_LIBRARY,
    ...extra,
  });

// ---- Fields every collection has (the `common` block of the schema) -----------------------------------------------

const title = field({
  name: 'title',
  label: 'Title',
  widget: 'string',
  pattern: TITLE_PATTERN,
  hint: 'Sentence case. Put one phrase in *asterisks* for the italic brass accent.',
});
const seoTitle = field({
  name: 'seoTitle',
  label: 'Browser title',
  widget: 'string',
  required: false,
  pattern: [`^.{1,${SEO_TITLE_MAX}}$`, `${SEO_TITLE_MAX} characters at most`],
  hint: `Optional. Shorter title for browser tabs and search results. Max ${SEO_TITLE_MAX} characters.`,
});
const date = dateField('date', 'Date', {
  default: '{{now}}',
  hint: 'The publish date. A date in the future keeps the post hidden until then.',
});
const updated = dateField('updated', 'Updated', {
  required: false,
  hint: 'Set this when the post is materially changed; the page then shows "Updated".',
});
const summary = field({
  name: 'summary',
  label: 'Summary',
  widget: 'text',
  pattern: SUMMARY_PATTERN,
  hint: 'Shown on cards, in search results and when the post is shared.',
});
const tags = field({
  name: 'tags',
  label: 'Tags',
  widget: 'list',
  required: false,
  max: 6,
  default: [],
  hint: 'Up to six. Reuse an existing tag before inventing one.',
  field: { name: 'tag', label: 'Tag', widget: 'string', pattern: TAG_PATTERN },
});
const COVER_HINT = `Shown on the post and when it is shared. 16:9, at least 1280px across. Your own image, not stock. Without one the post shows the placeholder. ${IMAGE_FORMATS_HINT}`;
const cover = imageField('cover', 'Cover image', COVER_HINT);
// The alt text of a picture field: required exactly when the picture is set (src/admin/image-alt.ts), so not marked "(optional)".
const imageAlt = (name: string, label: string, image: string, what: string) =>
  field({
    name,
    label,
    widget: 'image-alt',
    image,
    required: false,
    default: '',
    hint: `Needed whenever there is a ${what}: describe it in one plain sentence. Leave it empty only when there is no ${what}.`,
  });
const coverAlt = imageAlt('coverAlt', 'Cover image alt text', 'cover', 'cover image');
// The card's hover clip (docs/IMAGES.md "Hover clips"); the schema's rule is the same pattern.
const coverMotion = field({
  name: 'coverMotion',
  label: 'Hover clip (MP4)',
  widget: 'string',
  required: false,
  pattern: ['^/media/[a-z0-9][a-z0-9._/-]*\\.mp4$', 'An MP4 under /media/, e.g. /media/motion/my-post/hover.mp4'],
  hint: 'Optional. A short clip from Amberline Studio (hover.mp4, with hover.webm beside it) that plays while a reader points at the card. The picture above stays the still. Add the files to public/media/motion/<post>/ through git.',
});
const featured = field({
  name: 'featured',
  label: 'Feature on the home page',
  widget: 'boolean',
  default: false,
  required: false,
});
const draft = field({
  name: 'draft',
  label: 'Draft',
  widget: 'boolean',
  default: false,
  required: false,
  hint: 'A draft is left out of the site, archives, search and sitemap. Turn it on to hold a post back.',
});
const readTime = field({
  name: 'readTime',
  label: 'Reading time (minutes)',
  widget: 'number',
  value_type: 'int',
  min: 1,
  required: false,
  hint: 'Leave empty to have it worked out from the text.',
});
// ---- Waitlist (waitlist block: the `waitlist` switch on every post, the same name as in content.config.ts) ------------
// When on, and the waitlist is on in Site settings > Waitlist, the post ends with the waitlist band (src/components/WaitlistForm.astro).
const waitlist = field({
  name: 'waitlist',
  label: 'Waitlist form at the end',
  widget: 'boolean',
  default: false,
  required: false,
  hint: 'On: the waitlist form for R7 Orbit follows the post, before the related posts. It shows only while the waitlist is Enabled in Site settings > Waitlist, with the words set there. Use it on posts about R7 Orbit.',
});

// ---- Author (authors block: the `author` select on every post; the authors collection is further down) ---------------
const author = field({
  name: 'author',
  label: 'Author',
  widget: 'select',
  options: authorOptions,
  default: DEFAULT_AUTHOR,
  required: false,
  hint: 'Who the post is credited to. Hunter Newton unless an AI agent wrote it: then pick the agent that wrote it. Never credit an AI-written post to Hunter.',
});
const canonicalUrl = urlField(
  'canonicalUrl',
  'Canonical URL',
  'Only if the post was first published elsewhere: search engines then credit that address.',
);
const aiAssist = field({
  name: 'aiAssist',
  label: 'AI help',
  widget: 'select',
  required: false,
  options: [
    { label: 'None', value: 'none' },
    { label: 'Written by me, edited with AI help', value: 'edited' },
    { label: 'First draft written with AI help', value: 'drafted' },
  ],
  hint: 'Adds a "How this was made" note to the post. Say so whenever AI wrote or edited any of it.',
});

// ---- Body ---------------------------------------------------------------------------------------------------------

// No H1: the title is the page's one h1.
const BODY_BUTTONS = [
  'bold',
  'italic',
  'code',
  'link',
  'heading-two',
  'heading-three',
  'quote',
  'bulleted-list',
  'numbered-list',
];

/** The Body's hint: a post is written as Markdown here or as sections (the block below), never both. */
const BODY_OR_SECTIONS = 'Use sections OR the body, not both. Leave this empty when the post is written as sections.';

/** Blog bodies are MDX, so they can hold the article blocks. Everything else is plain Markdown. */
const body = (editorComponents: string[]) =>
  field({
    name: 'body',
    label: 'Body',
    widget: 'markdown',
    modes: ['rich_text', 'raw'],
    buttons: BODY_BUTTONS,
    editor_components: editorComponents,
    // Empty when the post is written as sections (the block below).
    required: false,
    hint: BODY_OR_SECTIONS,
  });

const plainBody = body(['image', 'code-block']);

// ==== Sections: a body written as blocks (docs/SECTIONS.md "Posts") ===============================================================
// Every kind can be written as a list of blocks instead of the Markdown body: the shared block library, the same "Add section" form as
// the About page (sections-config.ts, generated from src/lib/sections/definitions.ts). A post is written one way or the other: the
// editor refuses to save one with both (bodyOrSectionsCheck, src/admin/post-body.ts, registered in main.ts) and the build stops on one
// (bodyConflict, src/lib/content.ts). Pictures in blocks go to the kind's public/media/<kind>/ folder: the blocks read a picture's size
// from public/ (src/lib/section-images.ts), so the blog's blocks do not use its src/assets/blog folder.

const SECTIONS_HINT =
  'Use sections OR the body, not both. Sections are blocks you add, drag into order and remove (a heading, text, a picture, a quote, a video…); the body is one Markdown text. Leave the Body empty when you use sections. Check the preview on the right.';

/** The `sections` list of a post. `kind` is the folder its pictures are uploaded to (public/media/<kind>/). */
const postSections = (kind: string) =>
  field({
    ...(sectionsField({ label: 'Sections', hint: SECTIONS_HINT }) as unknown as Record<string, unknown>),
    ...mediaFolders(kind),
  });

// A vlog written as sections has no Markdown body to hold its transcript, so it has its own box (shown folded under the video).
const transcriptText = field({
  name: 'transcriptText',
  label: 'Transcript (for a vlog written as sections)',
  widget: 'markdown',
  modes: ['rich_text', 'raw'],
  buttons: BODY_BUTTONS,
  editor_components: [],
  required: false,
  hint: 'Only with sections: the transcript, shown folded under the notes. With a Markdown body, put the transcript at the end of the body under a "Transcript" heading and turn on "Transcript below" instead.',
});
// ==== end sections ===============================================================================================================

// ---- Blog ---------------------------------------------------------------------------------------------------------

const blogFields: CmsField[] = [
  title,
  seoTitle,
  field({ name: 'subtitle', label: 'Subtitle', widget: 'string', required: false, pattern: SUBTITLE_PATTERN }),
  date,
  summary,
  tags,
  imageField(
    'featuredImage',
    'Featured image',
    `The hero behind the headline, and the picture on the post's card and when it is shared. Wide (16:9) and at least 1600px across. Your own image, not stock. ${IMAGE_FORMATS_HINT}`,
    { media_folder: FEATURED_MEDIA_FOLDER, public_folder: FEATURED_PUBLIC_FOLDER },
  ),
  imageAlt('featuredImageAlt', 'Featured image alt text', 'featuredImage', 'featured image'),
  coverMotion,
  field({
    name: 'featuredImageBy',
    label: 'Featured image made by',
    widget: 'select',
    // The values are IMAGE_BY (src/lib/image-credit.ts), the same list as the schema's.
    options: [
      { label: `Me (${site.author.name})`, value: 'me' },
      { label: 'An agent', value: 'agent' },
    ],
    default: 'me',
    required: false,
    hint: `Shown under the headline as "Image by …". Me: "Image by ${site.author.name}". An agent: the name below.`,
  }),
  field({
    name: 'featuredImageAgent',
    label: 'Agent that made the featured image',
    // The agents' names, from src/content/authors/ (Pictor makes the post images); a new agent appears after the next deploy.
    widget: 'select',
    options: agentNameOptions,
    required: false,
    default: '',
    hint: 'Only when an agent made the image (usually Pictor, the imagery agent): shown as "Image by <name>".',
  }),
  // No cover: a blog post's featured image is also its card picture and its share image (src/lib/post-cards.ts).
  field({
    name: 'series',
    label: 'Series',
    widget: 'string',
    required: false,
    hint: 'The same name on every part of a series, written exactly alike. Then set the part number below.',
  }),
  field({
    name: 'seriesOrder',
    label: 'Part number in the series',
    widget: 'number',
    value_type: 'int',
    min: 1,
    required: false,
    hint: 'Required when there is a series: the build stops without it.',
  }),
  field({
    name: 'toc',
    label: 'Contents list',
    widget: 'boolean',
    required: false,
    hint: 'On or off. Leave it untouched to show a contents list only when there are three or more H2 headings.',
  }),
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  // No built-in 'image' here: the Image block (Figure) asks for alt text, caption, placement and size.
  body(['code-block', ...ARTICLE_COMPONENT_NAMES]),
  postSections('blog'),
];

// ---- News ---------------------------------------------------------------------------------------------------------

const newsFields: CmsField[] = [
  title,
  seoTitle,
  date,
  summary,
  urlField('sourceUrl', 'Source URL', 'Where the story was first reported. Required.', true),
  field({
    name: 'sourceName',
    label: 'Source name',
    widget: 'string',
    hint: 'Who published it, e.g. the lab or the outlet. Required.',
  }),
  field({
    name: 'take',
    label: 'My take',
    widget: 'text',
    required: false,
    hint: 'Your one- or two-sentence read, shown beside the source link.',
  }),
  field({
    name: 'topic',
    label: 'Topic',
    widget: 'select',
    required: false,
    options: Object.entries(NEWS_TOPICS).map(([value, label]) => ({ label, value })),
    hint: 'The kind of news. It picks the picture on the card and at the top of the item (the topic\'s brass symbol in pulse rings), unless a cover picture is set.',
  }),
  field({
    name: 'symbol',
    label: 'Symbol',
    widget: 'string',
    required: false,
    hint: 'The name of an object made for this item in R7 Orbit Studio (public/media/news/symbols/). Every item needs its own picture: set this whenever another item already uses the topic\'s symbol.',
  }),
  tags,
  cover,
  coverAlt,
  field({
    name: 'coverCredit',
    label: 'Cover credit',
    widget: 'string',
    required: false,
    hint: 'Who made the cover, shown on the card as "Image: <name>". A news cover is an official image from the announcement the item reports on (docs/IMAGES.md rule 7), so it is required with a cover.',
  }),
  field({
    name: 'stat',
    label: 'Card number',
    widget: 'string',
    required: false,
    hint: 'Optional. Without a cover, the card shows this big number instead of the topic picture: a figure from the item’s own sourced text, a few characters, e.g. $17.0B or 948.',
  }),
  field({
    name: 'statLabel',
    label: 'Card number: what it counts',
    widget: 'string',
    required: false,
    hint: 'A few words under the card number, e.g. revenue in one quarter. Needed with a card number.',
  }),
  coverMotion,
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  plainBody,
  postSections('news'),
];

// ---- Vlogs --------------------------------------------------------------------------------------------------------

const vlogFields: CmsField[] = [
  title,
  seoTitle,
  date,
  summary,
  field({
    name: 'youtubeId',
    label: 'YouTube video ID',
    widget: 'string',
    required: false,
    pattern: YOUTUBE_ID_PATTERN,
    hint: 'The 11 characters after v= in the video address (youtube.com/watch?v=dQw4w9WgXcQ), not the whole link. Fill in this or the video URL below: the build stops if both are empty. The video loads only when a reader presses play.',
  }),
  urlField(
    'videoUrl',
    'Video URL',
    'For a video that is not on YouTube: the page where it plays. Readers get a link to it. Leave empty when you set a YouTube ID.',
  ),
  field({
    name: 'duration',
    label: 'Duration',
    widget: 'string',
    pattern: TIMESTAMP_PATTERN,
    hint: 'Minutes and seconds, e.g. 12:48, or 1:02:30 for a long one. Required.',
  }),
  imageField(
    'poster',
    'Poster image',
    `The still shown before play. 16:9, at least 1280px across. Falls back to the cover image. Your own image, not stock. ${IMAGE_FORMATS_HINT}`,
  ),
  field({
    name: 'chapters',
    label: 'Chapters',
    widget: 'list',
    required: false,
    summary: '{{fields.t}} {{fields.title}}',
    hint: 'Optional. One line per chapter, in order.',
    fields: [
      field({ name: 't', label: 'Starts at', widget: 'string', pattern: TIMESTAMP_PATTERN, hint: 'm:ss, e.g. 5:15' }),
      field({ name: 'title', label: 'Chapter title', widget: 'string' }),
    ],
  }),
  field({
    name: 'transcript',
    label: 'Transcript below',
    widget: 'boolean',
    required: false,
    hint: 'Turn on when the body holds a transcript, so the page labels it as one.',
  }),
  tags,
  cover,
  coverAlt,
  coverMotion,
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  plainBody,
  postSections('vlogs'),
  transcriptText,
];

// ---- Projects -----------------------------------------------------------------------------------------------------

// A playable project: a browser game or app hosted at its own address, listed on /apps/. Everything here is optional; without
// Play URL the project is an ordinary one. An embedded address must be one that public/_headers lets the site frame (frame-src).
const playFields: CmsField[] = [
  field({
    name: 'playUrl',
    label: 'Play URL',
    widget: 'string',
    required: false,
    pattern: PLAY_URL_PATTERN,
    hint: 'Where the game or app runs, e.g. https://vesper.r7orbit.io/, or a page of this site such as /ascent/ (then set Play mode to link). Setting it makes this a Playable project: a Play section on the page, a Playable badge on cards, and a card on the Apps page. To embed it, its origin must be listed in frame-src in public/_headers.',
  }),
  field({
    name: 'appType',
    label: 'Type',
    widget: 'select',
    // The values are APP_TYPES (src/lib/app-types.ts), the same list as the schema's.
    options: APP_TYPE_IDS.map((value) => ({ label: APP_TYPES[value].label, value })),
    required: false,
    hint: `What it is on the Apps page: its label on the card, the type filter there, and the card's button (${APP_TYPE_IDS.map((t) => `${APP_TYPES[t].label}: ${APP_TYPES[t].action}`).join(', ')}). Left empty: ${APP_TYPES[DEFAULT_APP_TYPE].label}. Needs a Play URL.`,
  }),
  field({
    name: 'playMode',
    label: 'Play mode',
    widget: 'select',
    options: ['embed', 'link'],
    default: 'embed',
    required: false,
    hint: 'embed: it loads in the page when the visitor presses Play. link: only a button that opens it in a new tab.',
  }),
  field({
    name: 'playAspect',
    label: 'Game aspect ratio',
    widget: 'string',
    default: '16:9',
    required: false,
    pattern: PLAY_ASPECT_PATTERN,
    hint: 'Width:height of the game frame, e.g. 16:9 or 4:3. Only used when the game is embedded.',
  }),
  field({
    name: 'controls',
    label: 'Controls',
    widget: 'list',
    required: false,
    default: [],
    summary: '{{fields.key}}: {{fields.action}}',
    hint: 'The controls legend under the game, one row per input. Needs a Play URL.',
    fields: [
      field({ name: 'key', label: 'Key or input', widget: 'string', hint: 'e.g. Space, W / Up arrow, Mouse.' }),
      field({ name: 'action', label: 'What it does', widget: 'string', hint: 'e.g. Fire, Steer, Pause.' }),
    ],
  }),
  field({
    name: 'playNote',
    label: 'Play note',
    widget: 'string',
    required: false,
    pattern: PLAY_NOTE_PATTERN,
    hint: 'One short line shown with the game, e.g. Best on desktop with a mouse. Needs a Play URL.',
  }),
  field({
    name: 'platforms',
    label: 'Platforms',
    widget: 'select',
    multiple: true,
    options: ['desktop', 'mobile'],
    required: false,
    default: [],
    hint: 'Where the game works, shown as small labels with it. Needs a Play URL.',
  }),
  field({
    name: 'order',
    label: 'Order on the Apps page',
    widget: 'number',
    value_type: 'int',
    required: false,
    hint: 'Optional. A lower number comes first on the Apps page and the home page; those without one follow, newest first. Needs a Play URL.',
  }),
];

const projectFields: CmsField[] = [
  title,
  seoTitle,
  date,
  summary,
  field({
    name: 'status',
    label: 'Status',
    widget: 'select',
    options: ['idea', 'building', 'shipped', 'paused', 'archived'],
    default: 'building',
  }),
  field({
    name: 'stack',
    label: 'Stack',
    widget: 'list',
    required: false,
    default: [],
    hint: 'Languages, frameworks and tools, e.g. Electron, React, TypeScript.',
    field: { name: 'item', label: 'Technology', widget: 'string' },
  }),
  urlField('liveUrl', 'Live URL', 'Where people can use it.'),
  urlField('repoUrl', 'Repository URL', 'Any code host. For a GitHub repo, the field below is enough.'),
  repoField(
    'repo',
    'GitHub repository',
    'owner/name. Stars and the latest release are fetched from GitHub at build time.',
    false,
  ),
  dateField('started', 'Started', { required: false }),
  dateField('shipped', 'Shipped', { required: false }),
  field({
    name: 'role',
    label: 'My role',
    widget: 'string',
    required: false,
    hint: 'e.g. Solo, Design and code.',
  }),
  field({
    name: 'trailer',
    label: 'Game trailer',
    widget: 'object',
    required: false,
    collapsed: true,
    hint: 'Use files already in /media/projects/. Leave this group empty for projects without a trailer.',
    fields: [
      // Not required here: Decap asks for a group's required boxes even when the group is optional, so no project without a
      // trailer could be saved. The save check (content-check.ts) refuses a trailer with a part missing.
      field({ name: 'src', label: 'MP4 path', widget: 'string', required: false }),
      field({ name: 'poster', label: 'Poster path', widget: 'string', required: false }),
      field({ name: 'captions', label: 'English captions path (.vtt)', widget: 'string', required: false }),
      field({ name: 'note', label: 'Viewer note', widget: 'string', required: false }),
    ],
  }),
  field({
    name: 'gallery',
    label: 'Gallery',
    widget: 'list',
    required: false,
    default: [],
    summary: '{{fields.alt}}',
    hint: `Screenshots, opened full size from the project page. Every image needs alt text. ${IMAGE_FORMATS_HINT}`,
    fields: [
      field({ name: 'src', label: 'Image', widget: 'image', choose_url: false, media_library: IMAGE_LIBRARY }),
      field({
        name: 'alt',
        label: 'Alt text',
        widget: 'string',
        hint: 'Describe the image for someone who cannot see it.',
      }),
      field({ name: 'caption', label: 'Caption', widget: 'string', required: false }),
    ],
  }),
  field({
    name: 'timeline',
    label: 'Timeline',
    widget: 'list',
    required: false,
    default: [],
    summary: '{{fields.date}} {{fields.text}}',
    hint: 'What changed and when. Newest first reads best.',
    fields: [dateField('date', 'Date'), field({ name: 'text', label: 'What happened', widget: 'string' })],
  }),
  ...playFields,
  tags,
  cover,
  coverAlt,
  coverMotion,
  field({
    name: 'shareCover',
    label: 'Use the cover for shared links',
    widget: 'boolean',
    required: false,
    default: false,
    hint: 'A separate link preview image takes priority when supplied.',
  }),
  imageField('shareImage', 'Link preview image', 'Optional 1200 × 630 image for shared links. The cover stays on the card and project page.'),
  imageAlt('shareImageAlt', 'Link preview alt text', 'shareImage', 'link preview image'),
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  plainBody,
  postSections('projects'),
];

// ---- Repos --------------------------------------------------------------------------------------------------------

const repoFields: CmsField[] = [
  title,
  seoTitle,
  date,
  summary,
  repoField(
    'repo',
    'GitHub repository',
    'owner/name of a public repository. Stars, language and the README are fetched from GitHub at build time. Required.',
    true,
  ),
  urlField('homepage', 'Homepage', 'The project site, if it has one.'),
  field({
    name: 'readme',
    label: 'README source',
    widget: 'select',
    required: false,
    options: [
      { label: "GitHub: show the repository's README", value: 'github' },
      { label: 'Local: show the body of this post instead', value: 'local' },
    ],
    default: 'github',
  }),
  field({
    name: 'install',
    label: 'Install command',
    widget: 'text',
    required: false,
    hint: 'One command a reader can copy, e.g. git clone … && npm install.',
  }),
  field({
    name: 'relatedProject',
    label: 'Related project',
    widget: 'relation',
    collection: 'projects',
    value_field: '{{slug}}',
    search_fields: ['title'],
    display_fields: ['title'],
    required: false,
    hint: 'The project this repository belongs to, if any.',
  }),
  tags,
  cover,
  coverAlt,
  coverMotion,
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  plainBody,
  postSections('repos'),
];

// ---- Learning Hub (docs/LEARNING_HUB.md) ---------------------------------------------------------------------------
// The formats, topics and tools are the registries in src/lib/learn.ts: a new topic or tool is one line there, and these selects
// follow. Rules across fields (a tutorial's "What you need" and time, a tool guide's tool, sources on basics and tool guides) are
// the schema's: the editor runs it on Save (content-check.ts) and says which field to fix.

const learnFields: CmsField[] = [
  title,
  seoTitle,
  date,
  summary,
  field({
    name: 'format',
    label: 'Format',
    widget: 'select',
    options: LEARN_FORMAT_IDS.map((value) => ({ label: LEARN_FORMATS[value].label, value })),
    default: 'basics',
    hint: 'Basics: one idea explained. Tutorial: steps to follow. Tip: one thing to try today; the summary is the tip. Tool guide: one LLM or tool, how to start and its quirks.',
  }),
  field({
    name: 'topics',
    label: 'Topics',
    widget: 'select',
    multiple: true,
    min: 1,
    max: 3,
    options: LEARN_TOPIC_IDS.map((value) => ({ label: LEARN_TOPICS[value].label, value })),
    hint: 'One to three: what the reader gets better at.',
  }),
  field({
    name: 'tools',
    label: 'Tools',
    widget: 'select',
    multiple: true,
    required: false,
    max: 4,
    default: [],
    options: LEARN_TOOL_IDS.map((value) => ({ label: LEARN_TOOLS[value].name, value })),
    hint: 'Up to four: the LLMs or apps the entry uses. Leave empty for an entry about no tool in particular.',
  }),
  field({
    name: 'tool',
    label: 'Tool this guide is for',
    widget: 'select',
    required: false,
    options: LEARN_TOOL_IDS.map((value) => ({ label: LEARN_TOOLS[value].name, value })),
    hint: 'Tool guides only, and required for them: each tool has one guide.',
  }),
  dateField('checked', 'Last checked', {
    default: '{{now}}',
    hint: 'When the steps were last run, or the facts last confirmed. After 180 days the page says it may be out of date.',
  }),
  field({
    name: 'checkedWith',
    label: 'Checked with',
    widget: 'string',
    pattern: ['^.{1,80}$', 'Required, 80 characters at most'],
    hint: 'The model, app or version it was checked with, e.g. the model name and the operating system.',
  }),
  field({
    name: 'level',
    label: 'Level',
    widget: 'select',
    required: false,
    options: LEARN_LEVELS.map((value) => ({ label: LEVEL_LABEL[value], value })),
    hint: 'Optional. A hint for the reader, not a gate.',
  }),
  field({
    name: 'time',
    label: 'Takes about',
    widget: 'string',
    required: false,
    pattern: ['^\\d+(–\\d+)? (min|h)$', 'A number and min or h, e.g. 20 min, 1 h or 10–15 min'],
    hint: 'Tutorials only: how long the steps take.',
  }),
  field({
    name: 'needs',
    label: 'What you need',
    widget: 'list',
    required: false,
    max: 8,
    hint: 'Tutorials only: an account, an app, a version. One per line.',
    field: { name: 'item', label: 'Item', widget: 'string' },
  }),
  field({
    name: 'sources',
    label: 'Sources',
    widget: 'list',
    required: false,
    default: [],
    summary: '{{fields.title}}',
    hint: 'Where the facts come from: official docs first. At least one for basics and tool guides. Shown under the entry.',
    fields: [
      field({ name: 'title', label: 'Title', widget: 'string', hint: 'e.g. the page title of the docs page.' }),
      field({ name: 'url', label: 'Address', widget: 'string', pattern: URL_PATTERN }),
    ],
  }),
  tags,
  // No cover: like a blog post, the picture is the featured image (behind the headline, beside the contents, on the card).
  imageField(
    'featuredImage',
    'Picture',
    `Use the illustration made for this entry in R7 Orbit Studio, wide (16:9) and at least 1600px across. Tips can also have illustrations. ${IMAGE_FORMATS_HINT}`,
    { media_folder: LEARN_FEATURED_MEDIA_FOLDER, public_folder: LEARN_FEATURED_PUBLIC_FOLDER },
  ),
  imageAlt('featuredImageAlt', 'Picture alt text', 'featuredImage', 'picture'),
  coverMotion,
  field({
    name: 'featuredImageBy',
    label: 'Picture made by',
    widget: 'select',
    options: [
      { label: `Me (${site.author.name})`, value: 'me' },
      { label: 'An agent', value: 'agent' },
    ],
    default: 'agent',
    required: false,
    hint: 'Shown under the headline as "Image by …". Usually Pictor, the imagery agent.',
  }),
  field({
    name: 'featuredImageAgent',
    label: 'Agent that made the picture',
    widget: 'select',
    options: agentNameOptions,
    required: false,
    default: 'Pictor',
    hint: 'Only when an agent made the picture: shown as "Image by <name>".',
  }),
  field({
    name: 'toc',
    label: 'Contents list',
    widget: 'boolean',
    required: false,
    hint: 'On or off. Leave it untouched to show a contents list only when there are three or more H2 headings.',
  }),
  featured,
  draft,
  waitlist,
  updated,
  readTime,
  author,
  canonicalUrl,
  aiAssist,
  // MDX, like a blog post, so an entry can hold the article blocks (the Learning Hub's drawn visuals among them).
  body(['code-block', ...ARTICLE_COMPONENT_NAMES]),
  postSections('learn'),
];

// ---- Collections --------------------------------------------------------------------------------------------------

const collection = (c: Record<string, unknown>) =>
  ({
    create: true,
    format: 'frontmatter',
    slug: '{{slug}}',
    identifier_field: 'title',
    summary: '{{title}} · {{date}}',
    sortable_fields: ['date', 'title'],
    view_filters: [{ label: 'Drafts', field: 'draft', pattern: true }],
    ...c,
  }) as CmsCollection;

export const blogCollection = collection({
  name: 'blog',
  label: 'Blog posts',
  label_singular: 'Blog post',
  folder: 'src/content/blog',
  // `.mdx` so a body can hold the article components; existing `.md` posts keep working but are not listed here.
  extension: 'mdx',
  // Pictures in a blog body go to src/assets/blog (optimised). Images fields name their own folders (cover, featuredImage).
  media_folder: BLOG_BODY_MEDIA_FOLDER,
  public_folder: BLOG_BODY_PUBLIC_FOLDER,
  // The preview pane renders the post with the site's own styles (src/admin/preview.ts), as sections or as Markdown.
  editor: { preview: true },
  fields: blogFields,
});

export const newsCollection = collection({
  name: 'news',
  label: 'News',
  label_singular: 'News item',
  folder: 'src/content/news',
  extension: 'md',
  ...mediaFolders('news'),
  // A simpler preview than the blog's (src/admin/post-preview.ts): the page head and the body, as sections or as Markdown.
  editor: { preview: true },
  fields: newsFields,
});

export const vlogsCollection = collection({
  name: 'vlogs',
  label: 'Vlogs',
  label_singular: 'Vlog',
  folder: 'src/content/vlogs',
  extension: 'md',
  ...mediaFolders('vlogs'),
  // A simpler preview than the blog's (src/admin/post-preview.ts): the page head and the body, as sections or as Markdown.
  editor: { preview: true },
  fields: vlogFields,
});

export const projectsCollection = collection({
  name: 'projects',
  label: 'Projects',
  label_singular: 'Project',
  folder: 'src/content/projects',
  extension: 'md',
  ...mediaFolders('projects'),
  summary: '{{title}} · {{status}}',
  // A simpler preview than the blog's (src/admin/post-preview.ts): the page head and the body, as sections or as Markdown.
  editor: { preview: true },
  fields: projectFields,
});

export const learnCollection = collection({
  name: 'learn',
  label: 'Learning Hub',
  label_singular: 'Learning Hub entry',
  folder: 'src/content/learn',
  // `.mdx` so an entry can hold the article blocks; the starter entries are .mdx.
  extension: 'mdx',
  ...mediaFolders('learn'),
  summary: '{{title}} · {{format}}',
  // A simpler preview than the blog's (src/admin/post-preview.ts): the page head and the body, as sections or as Markdown.
  editor: { preview: true },
  fields: learnFields,
});

export const reposCollection = collection({
  name: 'repos',
  label: 'Repos',
  label_singular: 'Repo',
  folder: 'src/content/repos',
  extension: 'md',
  ...mediaFolders('repos'),
  summary: '{{title}} · {{repo}}',
  // A simpler preview than the blog's (src/admin/post-preview.ts): the page head and the body, as sections or as Markdown.
  editor: { preview: true },
  fields: repoFields,
});

// ---- Authors (authors block) --------------------------------------------------------------------------------------
// One JSON file per author in src/content/authors/, named by its slug. Hunter's name, bio and photo are not repeated here:
// they are read from site.json unless a field below is filled in. An agent needs a name and a bio (the build checks).

const authorFields: CmsField[] = [
  field({
    name: 'slug',
    label: 'Slug',
    widget: 'string',
    pattern: ['^[a-z0-9]+(-[a-z0-9]+)*$', 'Lowercase words joined with hyphens, e.g. hunter-newton'],
    hint: 'The address of the author page (/authors/<slug>/) and the file name. It must match the file name: do not change it after posts use it.',
  }),
  field({
    name: 'kind',
    label: 'Kind',
    widget: 'select',
    options: [
      { label: 'Person', value: 'person' },
      { label: 'AI agent', value: 'agent' },
    ],
    default: 'person',
  }),
  field({
    name: 'name',
    label: 'Name',
    widget: 'string',
    required: false,
    hint: 'Required for an agent. Leave empty for a person: the name comes from site.json.',
  }),
  field({
    name: 'subtitle',
    label: 'Subtitle',
    widget: 'string',
    required: false,
    pattern: ['^.{1,60}$', '60 characters at most'],
  }),
  field({
    name: 'bio',
    label: 'Bio',
    widget: 'text',
    required: false,
    hint: 'Required for an agent. Leave empty for a person: the bio comes from site.json.',
  }),
  imageField(
    'avatar',
    'Avatar',
    'Square, 512 px or more (docs/TEAM.md, "Avatars"). Leave empty for a person to use the photo in site.json. An agent without its own picture uses the R7 mark, /assets/r7-mark.svg.',
  ),
  field({
    name: 'avatarAlt',
    label: 'Avatar description',
    widget: 'string',
    required: false,
    hint: 'What the picture shows, in a sentence, read on the author page and the Team block. Leave empty for the R7 mark or a plain portrait: the name is beside it.',
  }),
];

export const authorsCollection = {
  name: 'authors',
  label: 'Authors',
  label_singular: 'Author',
  folder: 'src/content/authors',
  extension: 'json',
  format: 'json',
  // Avatars upload to public/media/authors/ (docs/TEAM.md, "Avatars (to do)").
  ...mediaFolders('authors'),
  create: true,
  // Posts are credited to an author by slug: deleting one, or changing its slug, would leave them crediting someone the site does not
  // have, and the build stops (unknownAuthorErrors). So no Delete button, and a save that changes the slug is refused (content-check.ts).
  delete: false,
  slug: '{{slug}}',
  identifier_field: 'slug',
  summary: '{{slug}} · {{kind}}',
  fields: authorFields,
} as unknown as CmsCollection;

export const collections: CmsCollection[] = [
  blogCollection,
  newsCollection,
  vlogsCollection,
  projectsCollection,
  reposCollection,
  learnCollection,
  authorsCollection,
];

export function buildConfig(env: AdminEnv): CmsConfig {
  return {
    // GitHub, signed in through the OAuth Worker (base_url + /auth, workers/cms-auth/). Open authoring is off: only people
    // with write access to the repository can edit, and the token the Worker returns is the author's own.
    backend: env.local
      ? { name: 'github', repo: env.repo, branch: env.branch }
      : {
          name: 'github',
          repo: env.repo,
          branch: env.branch,
          base_url: env.authUrl,
          auth_endpoint: 'auth',
          open_authoring: false,
        },
    // `local_backend` talks to `npm run cms` (decap-server) and falls back to the backend above if it is not running.
    local_backend: env.local,
    // Each post becomes a pull request, so CI builds it (and checks the schema) before it can reach the live site.
    // The local proxy has no pull requests, so there every save writes the file directly.
    publish_mode: env.local ? undefined : 'editorial_workflow',
    // The config is this object, not an /admin/config.yml (which would be a 404).
    load_config_file: false,
    // ---- Images (docs/IMAGES.md) -------------------------------------------------------------------------------------
    // The global library (the "Media" tab). Each collection and field above has its own upload folder.
    media_folder: MEDIA_FOLDER,
    public_folder: PUBLIC_FOLDER,
    // How an uploaded file is named: lowercase, accents dropped, anything but letters, digits, "-", "_" and "." becomes "-".
    // "My Photo (1).JPG" is stored as my-photo-1-.jpg. The same setting names new posts' files, which are already hyphenated.
    slug: { encoding: 'ascii', clean_accents: true, sanitize_replacement: '-' },
    // ---- end images --------------------------------------------------------------------------------------------------
    // The five post collections and the About page turn their live preview on; anything else (the authors) has none.
    editor: { preview: false },
    // The five post collections, then the block-built pages (src/admin/pages.ts), then the site settings (src/admin/settings.ts).
    collections: [
      ...collections,
      ...pageCollections,
      // ---- Site settings ----
      ...settingsCollections,
      // ---- end site settings ----
    ],
  };
}
