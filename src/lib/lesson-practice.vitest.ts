import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import files from '../data/tiny-notes.json';
import steps from '../data/agent-practice.json';
import { compareBatches, contextBudget, projectRules } from './lesson-practice';

it('accounts for the fixed 44 units and allows recovery after overflow', () => {
  expect(contextBudget(18, 10).left).toBe(28);
  expect(contextBudget(50, 10).left).toBe(-4);
  expect(contextBudget(50, 6).left).toBe(0);
  expect(contextBudget(100, 100).used).toBe(244);
});
it('compares batch cost only after applying the threshold', () => {
  const a = { correct: 8, cost: 0.04 },
    b = { correct: 9, cost: 0.1 };
  expect(compareBatches(9, a, b)).toContain('Only model B');
  expect(compareBatches(9, b, a)).toContain('Only model A');
  expect(compareBatches(8, a, b)).toContain('A costs $0.06 less');
  expect(compareBatches(8, b, a)).toContain('B costs $0.06 less');
  expect(compareBatches(9, b, b)).toContain('same cost');
  expect(compareBatches(10, a, b)).toContain('Neither');
});
it('keeps the sample project in sync with both tutorials', () => {
  const read = (slug: string) => readFileSync('src/content/learn/' + slug + '.mdx', 'utf8').replace(/\r\n/g, '\n');
  for (const file of Object.values(files)) expect(read('install-claude-code-windows')).toContain(file);
  expect(read('claude-md-project-rules')).toContain(files['CLAUDE.md']);
  expect(projectRules('tiny-notes', files['CLAUDE.md'].split('\n').slice(2).join('\n'))).toBe(files['CLAUDE.md']);
});
it('rejects incomplete rules and formats a line per instruction', () => {
  expect(projectRules(' ', 'check')).toBe('');
  expect(projectRules('Orbit', '\n')).toBe('');
  expect(projectRules(' Sample ', '- Run checks\r\n\nKeep comments')).toBe(
    '# Sample\n\n- Run checks\n- Keep comments\n',
  );
});
it('offers a way forward and feedback at each simulated step', () => {
  expect(steps).toHaveLength(4);
  for (const step of steps) {
    expect(step.choices.filter((choice) => choice.correct)).toHaveLength(1);
    expect(step.choices.some((choice) => !choice.correct)).toBe(true);
    expect(step.choices.every((choice) => choice.feedback.trim().length > 0)).toBe(true);
  }
});
