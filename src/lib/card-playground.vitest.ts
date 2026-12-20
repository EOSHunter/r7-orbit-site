import { describe, expect, it } from 'vitest';
import { cardExample } from './card-playground';
import starter from '../../tools/design-starter/examples/cards.html?raw';
import { fieldsFor } from './design-prompt';
import lessons from '../data/design-prompts.json';

describe('file card playground', () => {
  it('starts with a reproducible overflow and the fix restores the starter file', () => {
    const broken = cardExample({ wrap: false, frame: 'ink' });
    expect(broken.names).toHaveLength(2);
    expect(broken.css).not.toContain('overflow-wrap');
    expect(broken.guide).toContain('Wrapping is off');
    const fixed = cardExample({ wrap: true, frame: 'ink' });
    expect(fixed.html).toBe(starter.replaceAll('\r\n', '\n'));
    expect(fixed.css).toContain('overflow-wrap: anywhere;');
  });
  it('uses the frame independently and matches the prompt builder', () => {
    const state = cardExample({ wrap: true, frame: 'cobalt', third: 'custom.png' });
    expect(state.css).toContain('--frame: var(--cobalt)');
    expect(state.css).toContain('--label: var(--ink)');
    expect(state.names[2]).toBe('custom.png');
    expect(state.guide).toContain('custom.png');
    expect(state.answers.length).toBe(fieldsFor(lessons.system).length);
    expect(state.answers[3]).toContain('cobalt');
    expect(state.answers[4]).toContain('custom.png');
    expect(cardExample({ wrap: false, frame: 'ink', third: '  ' }).names[2]).toBe('square.webp');
  });
  it('exports typed text literally even when the filename resembles HTML', () => {
    const state = cardExample({ wrap: true, frame: 'ink', third: '$&<b>title</b>.txt' });
    expect(state.html).toContain('$&amp;&lt;b&gt;title&lt;/b&gt;.txt');
    expect(state.html).not.toContain('<b>');
    expect(state.guide).toContain('    $&<b>title</b>.txt');
  });
});
