// The Learning Hub (/learn/, docs/LEARNING_HUB.md): its formats, topics and tools, and the pure helpers its pages use. This file
// is the one place they are defined: the `learn` schema (src/lib/content-schemas.ts), the editor's selects (src/admin/config.ts),
// the hub and the entry page all read it. Adding a topic or a tool is one line here. No Astro imports, so the schema, the admin
// bundle and Vitest can load it.
import type { Post } from './content';

export const LEARN_PATH = '/learn/';

/** The hub's name in the eyebrow over its heading, the breadcrumb and structured data. Its words (heading, lead, description,
 *  empty state) are src/content/pages/learn.md, edited in /admin. */
export const LEARN_LABEL = 'Learn';

/**
 * The formats of an entry. Told apart by icon and label, never colour (design rule 3).
 *   label    the eyebrow on the entry and the card           plural   the eyebrow of the format's group on the hub
 *   heading  the group's heading on the hub (one *phrase*)   icon     an icon of the sprite (src/components/icons.ts)
 *   path     the format's own listing, /learn/<path>/ (phase 2)
 * The hub shows the groups in this order.
 */
export const LEARN_FORMATS = {
  basics: { label: 'Basics', plural: 'Basics', heading: 'Start *here*', icon: 'basics', path: 'basics' },
  tutorial: { label: 'Tutorial', plural: 'Tutorials', heading: 'Follow *along*', icon: 'tutorial', path: 'tutorials' },
  tip: { label: 'Tip', plural: 'Tips', heading: 'Try this *today*', icon: 'tip', path: 'tips' },
  tool: { label: 'Tool guide', plural: 'Tool guides', heading: 'Know your *tools*', icon: 'tool', path: 'tools' },
} as const;

export type LearnFormat = keyof typeof LEARN_FORMATS;
export const LEARN_FORMAT_IDS = Object.keys(LEARN_FORMATS) as [LearnFormat, ...LearnFormat[]];

/** What a reader wants to get better at. `blurb` is the line under the topic's name on the hub. */
export const LEARN_TOPICS = {
  'getting-started': { label: 'Getting started', blurb: 'What these tools are and how to start using them.' },
  prompting: { label: 'Prompting', blurb: 'Asking for what you want, and getting it.' },
  'coding-with-ai': { label: 'Coding with AI', blurb: 'Writing, fixing and shipping code with a model beside you.' },
  agents: { label: 'Agents', blurb: 'Models that plan, use tools and work in steps.' },
  'images-and-video': { label: 'Images & video', blurb: 'Making and editing pictures and film.' },
  'voice-and-audio': { label: 'Voice & audio', blurb: 'Speech, voices, music and sound.' },
  'local-models': { label: 'Local models', blurb: 'Running models on your own computer.' },
  'building-with-apis': { label: 'Building with APIs', blurb: 'Putting a model inside your own app.' },
} as const;

export type LearnTopic = keyof typeof LEARN_TOPICS;
export const LEARN_TOPIC_IDS = Object.keys(LEARN_TOPICS) as [LearnTopic, ...LearnTopic[]];

/** The LLMs and tools an entry can be tagged with. Shown by name only: no third-party logos. */
export const LEARN_TOOLS = {
  claude: { name: 'Claude', maker: 'Anthropic' },
  'claude-code': { name: 'Claude Code', maker: 'Anthropic' },
  chatgpt: { name: 'ChatGPT', maker: 'OpenAI' },
  gemini: { name: 'Gemini', maker: 'Google' },
  cursor: { name: 'Cursor', maker: 'Anysphere' },
  elevenlabs: { name: 'ElevenLabs', maker: 'ElevenLabs' },
  ollama: { name: 'Ollama', maker: 'Ollama' },
} as const;

export type LearnTool = keyof typeof LEARN_TOOLS;
export const LEARN_TOOL_IDS = Object.keys(LEARN_TOOLS) as [LearnTool, ...LearnTool[]];

export const LEARN_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export type LearnLevel = (typeof LEARN_LEVELS)[number];
export const LEVEL_LABEL: Record<LearnLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

/** Addresses under /learn/ that the hub's own pages use (phase 2), so an entry may not take them as its slug. */
export const RESERVED_LEARN_SLUGS = ['basics', 'tutorials', 'tips', 'tools', 'topics', 'glossary', 'page'] as const;

/** An entry not checked for this long says so on its page. */
export const STALE_AFTER_DAYS = 180;

/** The fields of a `learn` entry that the helpers read (the schema has them all). */
export interface LearnFields {
  format: LearnFormat;
  topics: readonly LearnTopic[];
  tools: readonly LearnTool[];
  checked: Date;
  checkedWith: string;
  level?: LearnLevel;
  needs?: readonly string[];
  time?: string;
  tool?: LearnTool;
  sources: readonly { title: string; url: string }[];
}

export type LearnPost = Post & { data: Post['data'] & LearnFields };

const DAY = 24 * 60 * 60 * 1000;

/** Whole days from `checked` to `now` (0 for a date in the future). */
export function daysSince(checked: Date, now: Date): number {
  return Math.max(0, Math.floor((now.getTime() - checked.getTime()) / DAY));
}

export function isStale(checked: Date, now: Date = new Date()): boolean {
  return daysSince(checked, now) > STALE_AFTER_DAYS;
}

/** "7 months ago", "1 year ago": how old a check is, in the words the stale note uses. */
export function ageInWords(checked: Date, now: Date = new Date()): string {
  const days = daysSince(checked, now);
  const months = Math.floor(days / 30.44);
  if (months < 12) return months <= 1 ? '1 month ago' : `${months} months ago`;
  const years = Math.floor(months / 12);
  return years === 1 ? '1 year ago' : `${years} years ago`;
}

/** The note an old entry carries, or undefined while it is fresh. The site rebuilds daily, so the note appears on time. */
export function staleNote(checked: Date, now: Date = new Date()): string | undefined {
  if (!isStale(checked, now)) return undefined;
  return `Checked ${ageInWords(checked, now)}. Some details may have changed.`;
}

/** Build errors for entries whose slug is an address the hub keeps for itself. */
export function reservedSlugErrors(posts: readonly Pick<Post, 'id'>[]): string[] {
  const reserved: readonly string[] = RESERVED_LEARN_SLUGS;
  return posts
    .filter((post) => reserved.includes(post.id))
    .map(
      (post) =>
        `src/content/learn/${post.id}: "${post.id}" is kept for a Learning Hub page (/learn/${post.id}/). Rename the file.`,
    );
}

/** Build errors for two tool guides of the same tool: each tool has one guide. */
export function duplicateGuideErrors(posts: readonly LearnPost[]): string[] {
  const seen = new Map<string, string>();
  const errors: string[] = [];
  for (const post of posts) {
    const tool = post.data.format === 'tool' ? post.data.tool : undefined;
    if (!tool) continue;
    const first = seen.get(tool);
    if (first) errors.push(`src/content/learn/${post.id}: ${LEARN_TOOLS[tool].name} already has a tool guide (${first}).`);
    else seen.set(tool, post.id);
  }
  return errors;
}

/** Published entries of one format, newest first (`posts` is already sorted). */
export function ofFormat<P extends LearnPost>(posts: readonly P[], format: LearnFormat): P[] {
  return posts.filter((post) => post.data.format === format);
}

/** Other entries that share a topic with this one, most shared topics first, then newest; at most `limit`. */
export function moreOnTopic<P extends LearnPost>(post: P, all: readonly P[], limit = 3): P[] {
  const topics = new Set(post.data.topics);
  return all
    .filter((other) => other.id !== post.id)
    .map((other) => ({ other, shared: other.data.topics.filter((t) => topics.has(t)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.data.date.getTime() - a.other.data.date.getTime())
    .slice(0, limit)
    .map(({ other }) => other);
}

/** How many cards each group on the hub shows before its "All" link (phase 2 adds the format pages the link goes to). */
export const HUB_GROUP_SIZE = 6;

/** The hub's groups: each format that has entries, in the order of LEARN_FORMATS, with its newest entries. */
export function hubGroups<P extends LearnPost>(posts: readonly P[], size = HUB_GROUP_SIZE): { format: LearnFormat; posts: P[]; total: number }[] {
  return LEARN_FORMAT_IDS.map((format) => {
    const all = ofFormat(posts, format);
    return { format, posts: all.slice(0, size), total: all.length };
  }).filter((group) => group.total > 0);
}
