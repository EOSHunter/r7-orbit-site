import { describe, expect, it } from 'vitest';
import {
  compareCardsHtml,
  compareCardsProblems,
  contextMeterHtml,
  contextMeterProblems,
  flowHtml,
  flowProblems,
  promptCompareHtml,
  promptCompareProblems,
  tokenStripHtml,
  tokenStripProblems,
} from './learn-visuals';

describe('PromptCompare', () => {
  it('draws both prompts with their labels, escaped, keeping line breaks for CSS', () => {
    const html = promptCompareHtml({ before: 'fix <it>', after: 'Fix the bug\nin list.js', afterLabel: 'Clearer', caption: 'Example prompts.' });
    expect(html).toContain('<p class="art-prompt-label">Before</p>');
    expect(html).toContain('<p class="art-prompt-label">Clearer</p>');
    expect(html).toContain('fix &lt;it&gt;');
    expect(html).toContain('Fix the bug\nin list.js');
    expect(html).toContain('<figcaption>Example prompts.</figcaption>');
  });
  it('needs both prompts and a caption', () => {
    expect(promptCompareProblems('a', 'b', 'c')).toEqual([]);
    expect(promptCompareProblems('', ' ', undefined)).toHaveLength(3);
  });
});

describe('Flow', () => {
  const steps = [{ title: 'Gather context' }, { title: 'Take action', text: 'Edit `list.js`' }, { title: 'Verify' }];
  it('numbers the steps and shows `code` as code', () => {
    const html = flowHtml({ steps });
    expect(html).toContain('data-count="3"');
    expect(html.match(/class="art-flow-n"/g)).toHaveLength(3);
    expect(html).toContain('Edit <code>list.js</code>');
    expect(html).not.toContain('art-flow-loop');
  });
  it('says where a loop goes back to, and when it stops', () => {
    const html = flowHtml({ steps, loop: true, loopLabel: 'until the check passes' });
    expect(html).toContain('data-loop');
    expect(html).toContain('Back to step 1: until the check passes');
  });
  it('wants two to six titled steps', () => {
    expect(flowProblems(steps)).toEqual([]);
    expect(flowProblems([{ title: 'One' }])).toHaveLength(1);
    expect(flowProblems(Array.from({ length: 7 }, (_, i) => ({ title: `S${i}` })))).toHaveLength(1);
    expect(flowProblems([{ title: 'A' }, { title: '' }])).toEqual(['steps[1].title is required.']);
  });
});

describe('TokenStrip', () => {
  it('shows the whole text, then each piece, with a leading space as a dim dot, and counts the pieces', () => {
    const html = tokenStripHtml({ tokens: ['Token', 'izers', ' split', ' text', '.'], caption: 'An illustration.' });
    expect(html).toContain('<p class="art-tokens-text">Tokenizers split text.</p>');
    expect(html).toContain('<li class="art-token"><span class="art-token-space" aria-hidden="true">·</span>split</li>');
    expect(html).toContain('aria-label="The same text as 5 pieces"');
    expect(html).toContain('5 pieces');
  });
  it('needs pieces and a caption that says it is an illustration', () => {
    expect(tokenStripProblems(['a', 'b'], 'x')).toEqual([]);
    expect(tokenStripProblems(['a'], '')).toHaveLength(2);
    expect(tokenStripProblems(['a', ''], 'x')).toHaveLength(1);
  });
});

describe('ContextMeter', () => {
  it('scales the parts to the bar and lists each in words', () => {
    const html = contextMeterHtml({ parts: [{ label: 'Instructions', size: 1, kind: 'fixed' }, { label: 'Your chat', size: 3 }], label: 'One window' });
    expect(html).toContain('style="flex-grow:25"');
    expect(html).toContain('style="flex-grow:75"');
    expect(html).toContain('<li data-kind="chat"><span class="art-context-key" aria-hidden="true"></span>Your chat</li>');
    expect(html).toContain('<div class="art-context-bar" aria-hidden="true">');
  });
  it('checks labels, sizes and kinds', () => {
    expect(contextMeterProblems([{ label: 'a', size: 1 }, { label: 'b', size: 2, kind: 'reply' }])).toEqual([]);
    expect(contextMeterProblems([{ label: 'a', size: 1 }])).toHaveLength(1);
    expect(contextMeterProblems([{ label: '', size: 0 }, { label: 'b', size: 1, kind: 'other' }])).toHaveLength(3);
  });
});

describe('CompareCards', () => {
  it('draws two cards with their points', () => {
    const html = compareCardsHtml({ cards: [{ title: 'Open', points: ['You run it'] }, { title: 'Closed', lead: 'Through an API', points: ['They run it'] }] });
    expect(html.match(/class="art-versus-card"/g)).toHaveLength(2);
    expect(html).toContain('<p class="art-versus-lead">Through an API</p>');
    expect(html).toContain('<li>They run it</li>');
  });
  it('wants exactly two cards, each with a title and a point', () => {
    expect(compareCardsProblems([{ title: 'A', points: ['x'] }, { title: 'B', points: ['y'] }])).toEqual([]);
    expect(compareCardsProblems([{ title: 'A', points: ['x'] }])).toHaveLength(1);
    expect(compareCardsProblems([{ title: '', points: [] }, { title: 'B', points: ['y'] }])).toHaveLength(2);
  });
});
