// The drawn visuals a Learning Hub entry uses where a picture explains better than a paragraph (docs/LEARNING_HUB.md, "Visuals";
// docs/ARTICLE_COMPONENTS.md): before/after prompts, a flow of steps (or a loop), a sentence split into tokens, a context window
// filling up, and two things side by side. Drawn from the design system's tokens, no picture files. One source of markup for the
// Astro components in src/components/article/ and the editor's preview (src/admin/blocks.ts). Pure strings; every value is
// escaped. Unit-tested in learn-visuals.vitest.ts.
import { escapeHtml, withCode } from './article-brand';

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const captionHtml = (caption: string) => (caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : '');

// ---- Prompt compare --------------------------------------------------------------------------------------------------

export interface PromptCompareData {
  before?: unknown;
  after?: unknown;
  beforeLabel?: unknown;
  afterLabel?: unknown;
  caption?: unknown;
}

/** A weak prompt and a better one, side by side from 600px of column, stacked below. The prompts keep their line breaks. */
export function promptCompareHtml(d: PromptCompareData): string {
  const panel = (which: 'before' | 'after', label: string, text: string) =>
    `<div class="art-prompt" data-side="${which}">` +
    `<p class="art-prompt-label">${escapeHtml(label)}</p>` +
    `<p class="art-prompt-text">${escapeHtml(text)}</p>` +
    `</div>`;
  return (
    `<figure class="art-compare-prompts">` +
    `<div class="art-compare-grid">` +
    panel('before', str(d.beforeLabel) || 'Before', str(d.before)) +
    panel('after', str(d.afterLabel) || 'Better', str(d.after)) +
    `</div>` +
    captionHtml(str(d.caption)) +
    `</figure>`
  );
}

export function promptCompareProblems(before: unknown, after: unknown, caption: unknown): string[] {
  const out: string[] = [];
  if (!str(before)) out.push('before is required (the weaker prompt).');
  if (!str(after)) out.push('after is required (the better prompt).');
  if (!str(caption)) out.push('caption is required: say the prompts are examples written for this page.');
  return out;
}

// ---- Flow --------------------------------------------------------------------------------------------------------------

export interface FlowStep {
  title: string;
  text?: string;
}

export const FLOW_MIN = 2;
export const FLOW_MAX = 6;

/**
 * Numbered steps joined by a hairline: across from 560px of column, down a rail below. With `loop`, the last step leads back to
 * the first, and `loopLabel` says when it stops ("Until the check passes").
 */
export function flowHtml(d: { steps?: unknown; loop?: unknown; loopLabel?: unknown; caption?: unknown }): string {
  const steps = list(d.steps).slice(0, FLOW_MAX) as Partial<FlowStep>[];
  const loop = d.loop === true;
  const loopLabel = str(d.loopLabel);
  return (
    `<figure class="art-flow" data-count="${steps.length}"${loop ? ' data-loop' : ''}>` +
    `<ol class="art-flow-steps" role="list">` +
    steps
      .map(
        (s, i) =>
          `<li class="art-flow-step"><span class="art-flow-n" aria-hidden="true">${i + 1}</span>` +
          `<span class="art-flow-body"><span class="art-flow-title">${withCode(str(s.title))}</span>` +
          (str(s.text) ? `<span class="art-flow-text">${withCode(str(s.text))}</span>` : '') +
          `</span></li>`,
      )
      .join('') +
    `</ol>` +
    (loop
      ? `<p class="art-flow-loop"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"></path><path d="M18 3v4h-4M6 21v-4h4"></path></svg>` +
        `<span>Back to step 1${loopLabel ? `: ${escapeHtml(loopLabel)}` : ''}</span></p>`
      : '') +
    captionHtml(str(d.caption)) +
    `</figure>`
  );
}

export function flowProblems(steps: unknown): string[] {
  const all = list(steps) as Partial<FlowStep>[];
  if (all.length < FLOW_MIN) return [`steps: give ${FLOW_MIN} to ${FLOW_MAX}.`];
  const out: string[] = [];
  if (all.length > FLOW_MAX) out.push(`steps: at most ${FLOW_MAX}, got ${all.length}.`);
  all.forEach((s, i) => {
    if (!str(s?.title)) out.push(`steps[${i}].title is required.`);
  });
  return out;
}

// ---- Token strip ---------------------------------------------------------------------------------------------------------

/**
 * Text split into pieces, each piece a chip, so a reader sees that a model reads pieces, not words. A piece that starts with a
 * space shows the space as a dim dot. The split is an illustration (a real tokenizer splits differently), so the caption must
 * say so; the count under the chips is the number of pieces shown.
 */
export function tokenStripHtml(d: { tokens?: unknown; caption?: unknown }): string {
  const tokens = list(d.tokens).filter((t): t is string => typeof t === 'string' && t.length > 0);
  const text = tokens.join('');
  return (
    `<figure class="art-tokens">` +
    `<p class="art-tokens-text">${escapeHtml(text.trim())}</p>` +
    `<ol class="art-tokens-strip" role="list" aria-label="The same text as ${tokens.length} pieces">` +
    tokens
      .map((t) => {
        const lead = t.startsWith(' ');
        const body = lead ? t.slice(1) : t;
        return `<li class="art-token">${lead ? '<span class="art-token-space" aria-hidden="true">·</span>' : ''}${escapeHtml(body)}</li>`;
      })
      .join('') +
    `</ol>` +
    `<p class="art-tokens-count">${tokens.length} pieces</p>` +
    captionHtml(str(d.caption)) +
    `</figure>`
  );
}

export function tokenStripProblems(tokens: unknown, caption: unknown): string[] {
  const out: string[] = [];
  const all = list(tokens);
  if (all.length < 2) out.push('tokens: give at least two pieces.');
  if (all.some((t) => typeof t !== 'string' || t.length === 0)) out.push('tokens: every piece is a non-empty string.');
  if (!str(caption)) out.push('caption is required: say the split is an illustration, not a real tokenizer.');
  return out;
}

// ---- Context meter -------------------------------------------------------------------------------------------------------

export type ContextPartKind = 'fixed' | 'chat' | 'tools' | 'reply' | 'free' | 'dropped';
export const CONTEXT_KINDS: ContextPartKind[] = ['fixed', 'chat', 'tools', 'reply', 'free', 'dropped'];

export interface ContextPart {
  label: string;
  /** A share of the window, as a rough proportion (the parts are scaled to fill the bar). */
  size: number;
  kind?: ContextPartKind;
}

/**
 * The context window as one bar, split into what fills it. The bar is decorative (aria-hidden); the legend under it lists every
 * part in words, in the same order, so it is what a screen reader reads. Sizes are rough shares, scaled to the bar.
 */
export function contextMeterHtml(d: { parts?: unknown; label?: unknown; caption?: unknown }): string {
  const parts = (list(d.parts) as Partial<ContextPart>[]).filter((p) => str(p?.label) && Number(p?.size) > 0);
  const total = parts.reduce((sum, p) => sum + Number(p.size), 0) || 1;
  const kindOf = (p: Partial<ContextPart>): ContextPartKind => (CONTEXT_KINDS.includes(p.kind as ContextPartKind) ? (p.kind as ContextPartKind) : 'chat');
  const label = str(d.label);
  return (
    `<figure class="art-context">` +
    (label ? `<p class="art-context-label">${escapeHtml(label)}</p>` : '') +
    `<div class="art-context-bar" aria-hidden="true">` +
    parts
      .map((p) => `<span class="art-context-part" data-kind="${kindOf(p)}" style="flex-grow:${Math.round((Number(p.size) / total) * 1000) / 10}"></span>`)
      .join('') +
    `</div>` +
    `<ul class="art-context-legend" role="list">` +
    parts.map((p) => `<li data-kind="${kindOf(p)}"><span class="art-context-key" aria-hidden="true"></span>${escapeHtml(str(p.label))}</li>`).join('') +
    `</ul>` +
    captionHtml(str(d.caption)) +
    `</figure>`
  );
}

export function contextMeterProblems(parts: unknown): string[] {
  const all = list(parts) as Partial<ContextPart>[];
  if (all.length < 2) return ['parts: give at least two.'];
  const out: string[] = [];
  all.forEach((p, i) => {
    if (!str(p?.label)) out.push(`parts[${i}].label is required.`);
    if (!(Number(p?.size) > 0)) out.push(`parts[${i}].size must be a number above 0.`);
    if (p?.kind !== undefined && !CONTEXT_KINDS.includes(p.kind as ContextPartKind)) out.push(`parts[${i}].kind must be one of ${CONTEXT_KINDS.join(', ')}.`);
  });
  return out;
}

// ---- Compare cards -------------------------------------------------------------------------------------------------------

export interface CompareCard {
  title: string;
  /** One line under the title. */
  lead?: string;
  points: string[];
}

/** Two things side by side from 600px of column (stacked below): a title, a line, and the points that tell them apart. */
export function compareCardsHtml(d: { cards?: unknown; caption?: unknown }): string {
  const cards = (list(d.cards) as Partial<CompareCard>[]).slice(0, 2);
  return (
    `<figure class="art-versus">` +
    `<div class="art-versus-grid">` +
    cards
      .map(
        (c) =>
          `<section class="art-versus-card">` +
          `<p class="art-versus-title">${escapeHtml(str(c.title))}</p>` +
          (str(c.lead) ? `<p class="art-versus-lead">${withCode(str(c.lead))}</p>` : '') +
          `<ul role="list">${list(c.points).map((p) => `<li>${withCode(str(p))}</li>`).join('')}</ul>` +
          `</section>`,
      )
      .join('') +
    `</div>` +
    captionHtml(str(d.caption)) +
    `</figure>`
  );
}

export function compareCardsProblems(cards: unknown): string[] {
  const all = list(cards) as Partial<CompareCard>[];
  if (all.length !== 2) return [`cards: give exactly two, got ${all.length}.`];
  const out: string[] = [];
  all.forEach((c, i) => {
    if (!str(c?.title)) out.push(`cards[${i}].title is required.`);
    if (list(c?.points).length === 0) out.push(`cards[${i}].points: give at least one.`);
  });
  return out;
}
