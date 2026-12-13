// The Learning Hub's registries and helpers (src/lib/learn.ts), and the `learn` schema's rules across fields, run the way the editor
// runs them on Save (src/admin/content-check.ts), so a rule here is the rule the build and the editor both apply.
import { readdirSync, readFileSync } from 'node:fs';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { describe, expect, it } from 'vitest';
import { authorNames } from '../admin/authors';
import { collections } from '../admin/config';
import { contentProblems } from '../admin/content-check';
import { fieldLabels } from '../admin/field-labels';
import { ICON_NAMES } from '../components/icons';
import type { Post } from './content';
import {
  ageInWords,
  duplicateGuideErrors,
  hubGroups,
  isStale,
  LEARN_FORMAT_IDS,
  LEARN_FORMATS,
  moreOnTopic,
  reservedSlugErrors,
  staleNote,
  STALE_AFTER_DAYS,
  type LearnFields,
  type LearnPost,
} from './learn';

const DAY = 24 * 60 * 60 * 1000;
const now = new Date('2026-12-08T12:00:00Z');
const daysAgo = (days: number) => new Date(now.getTime() - days * DAY);

let n = 0;
function entry(fields: Partial<LearnFields> & { id?: string; date?: string } = {}): LearnPost {
  const { id = `entry-${++n}`, date = '2026-11-01', ...learn } = fields;
  return {
    collection: 'learn',
    id,
    data: {
      title: id,
      date: new Date(date),
      tags: [],
      featured: false,
      draft: false,
      format: 'basics',
      topics: ['getting-started'],
      tools: [],
      checked: new Date(date),
      checkedWith: 'A model',
      sources: [],
      ...learn,
    } as Post['data'] & LearnFields,
  };
}

describe('the registries', () => {
  it('give every format an icon the sprite has, and a listing address the hub keeps for itself', () => {
    for (const id of LEARN_FORMAT_IDS) {
      expect(ICON_NAMES as readonly string[], id).toContain(LEARN_FORMATS[id].icon);
      expect(reservedSlugErrors([{ id: LEARN_FORMATS[id].path }]), id).toHaveLength(1);
    }
  });
});

describe('freshness', () => {
  it(`is stale only after ${STALE_AFTER_DAYS} days`, () => {
    expect(isStale(daysAgo(STALE_AFTER_DAYS), now)).toBe(false);
    expect(isStale(daysAgo(STALE_AFTER_DAYS + 1), now)).toBe(true);
    expect(staleNote(daysAgo(30), now)).toBeUndefined();
  });

  it('says how old the check is in months, then years', () => {
    expect(staleNote(daysAgo(215), now)).toBe('Checked 7 months ago. Some details may have changed.');
    expect(ageInWords(daysAgo(40), now)).toBe('1 month ago');
    expect(ageInWords(daysAgo(370), now)).toBe('1 year ago');
    expect(ageInWords(daysAgo(800), now)).toBe('2 years ago');
  });
});

describe('build errors', () => {
  it('stop an entry that takes an address the hub keeps (tips, glossary, …), naming the file', () => {
    expect(reservedSlugErrors([{ id: 'tips' }, { id: 'glossary' }, { id: 'how-tokens-work' }])).toEqual([
      'src/content/learn/tips: "tips" is kept for a Learning Hub page (/learn/tips/). Rename the file.',
      'src/content/learn/glossary: "glossary" is kept for a Learning Hub page (/learn/glossary/). Rename the file.',
    ]);
  });

  it('stop a second guide to the same tool', () => {
    const posts = [
      entry({ id: 'cursor-guide', format: 'tool', tool: 'cursor' }),
      entry({ id: 'cursor-again', format: 'tool', tool: 'cursor' }),
      entry({ id: 'claude-guide', format: 'tool', tool: 'claude' }),
    ];
    expect(duplicateGuideErrors(posts)).toEqual(['src/content/learn/cursor-again: Cursor already has a tool guide (cursor-guide).']);
  });
});

describe('the hub', () => {
  it('keeps older tips reachable when a seventh tip arrives', () => {
    const tips = Array.from({ length: 7 }, () => entry({ format: 'tip' }));
    const [group] = hubGroups(tips);
    expect(group.posts).toHaveLength(tips.length);
  });

  it('groups entries by format in the registry order, skips empty formats and keeps the newest of each', () => {
    const posts = [
      entry({ id: 'tip-1', format: 'tip' }),
      entry({ id: 'guide', format: 'tool', tool: 'claude' }),
      entry({ id: 'tip-2', format: 'tip' }),
      entry({ id: 'tip-3', format: 'tip' }),
      entry({ id: 'basic', format: 'basics' }),
    ];
    const groups = hubGroups(posts, 2);
    expect(groups.map((g) => [g.format, g.posts.map((p) => p.id), g.total])).toEqual([
      ['basics', ['basic'], 1],
      ['tip', ['tip-1', 'tip-2'], 3],
      ['tool', ['guide'], 1],
    ]);
    expect(hubGroups([])).toEqual([]);
  });

  it('suggests entries that share the most topics, then the newest, never the entry itself', () => {
    const post = entry({ id: 'this', topics: ['prompting', 'agents'] });
    const all = [
      post,
      entry({ id: 'one-shared-new', topics: ['agents'], date: '2026-11-20' }),
      entry({ id: 'two-shared', topics: ['agents', 'prompting'], date: '2026-10-01' }),
      entry({ id: 'one-shared-old', topics: ['prompting'], date: '2026-09-01' }),
      entry({ id: 'none-shared', topics: ['local-models'] }),
    ];
    expect(moreOnTopic(post, all).map((p) => p.id)).toEqual(['two-shared', 'one-shared-new', 'one-shared-old']);
  });
});

describe('the learn schema, as the editor runs it on Save', () => {
  const labels = fieldLabels({ collections })('learn');
  const authors = Object.keys(authorNames);
  const check = (data: Record<string, unknown>) => contentProblems('learn', data, { labels, authors }).join(' ');
  const tip = {
    title: 'A tip',
    date: '2026-11-06',
    summary: 'One line.',
    format: 'tip',
    topics: ['prompting'],
    checked: '2026-11-06',
    checkedWith: 'A model',
    body: 'Words.',
  };

  it('accepts every fixture entry', () => {
    const dir = 'tests/fixtures/posts/learn';
    const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
    expect(files.length).toBeGreaterThanOrEqual(4);
    for (const file of files) {
      const { frontmatter, content } = parseFrontmatter(readFileSync(`${dir}/${file}`, 'utf8'));
      expect(contentProblems('learn', { ...frontmatter, body: content }, { labels, authors }), file).toEqual([]);
    }
  });

  it('accepts a plain tip', () => expect(check(tip)).toBe(''));

  it('keeps "What you need" and the time to tutorials', () => {
    expect(check({ ...tip, needs: ['An account'] })).toMatch(/needs is for a tutorial only/);
    expect(check({ ...tip, time: '20 min' })).toMatch(/time is for a tutorial only/);
    expect(check({ ...tip, format: 'tutorial', time: '20 min', needs: ['An account'] })).toBe('');
    expect(check({ ...tip, format: 'tutorial', time: 'twenty minutes' })).toMatch(/20 min/);
  });

  it('needs a tool on a tool guide, and only there', () => {
    const sources = [{ title: 'Docs', url: 'https://example.com/docs/' }];
    expect(check({ ...tip, format: 'tool', sources })).toMatch(/a tool guide names its tool/);
    expect(check({ ...tip, tool: 'claude' })).toMatch(/for a tool guide only/);
    expect(check({ ...tip, format: 'tool', tool: 'claude', sources })).toBe('');
  });

  it('needs a source on basics and tool guides', () => {
    expect(check({ ...tip, format: 'basics' })).toMatch(/basics entry needs at least one source/);
    expect(check({ ...tip, format: 'tool', tool: 'gemini' })).toMatch(/tool guide needs at least one source/);
  });

  it('refuses a topic or tool the registries do not have, and a check in the future', () => {
    expect(check({ ...tip, topics: ['cooking'] })).toMatch(/a topic is one of/);
    expect(check({ ...tip, topics: [] })).toMatch(/at least one topic/);
    expect(check({ ...tip, tools: ['notepad'] })).toMatch(/a tool is one of/);
    expect(check({ ...tip, checked: '2099-01-01' })).toMatch(/checked is a day that has passed/);
  });
});
