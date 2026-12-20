import { describe, it, expect } from 'vitest';
import { crc32 } from 'node:zlib';
import { parse } from 'yaml';
import { assembleSkill, skillZip, type SkillDraft } from './skill-builder';

const draft: SkillDraft = {
  name: 'review-card',
  description: 'Review a story card before editing.',
  broken: false,
  rules: { brand: 'Credit the writer.', art: 'Keep both wings visible.', system: 'Text in HTML.' },
};

describe('skill exercise', () => {
  it('makes one complete, portable project skill, with UTF-8 text', () => {
    const skill = assembleSkill({
      ...draft,
      description: 'Review: "moth" #1',
      rules: { ...draft.rules, brand: 'Crédit ✓' },
    });
    const bytes = skillZip(skill);
    const data = Buffer.from(bytes);
    let i = data.readUInt32LE(data.length - 6);
    const files = new Map<string, string>();
    while (data.readUInt32LE(i) === 0x02014b50) {
      const length = data.readUInt16LE(i + 28);
      const name = data.toString('utf8', i + 46, i + 46 + length);
      const start = data.readUInt32LE(i + 42) + 30 + length;
      const body = data.subarray(start, start + data.readUInt32LE(i + 20));
      expect(crc32(body)).toBe(data.readUInt32LE(i + 16));
      files.set(name, body.toString());
      i += 46 + length;
    }
    const base = '.agents/skills/review-card/';
    expect(files.size).toBe(4);
    const md = files.get(base + 'SKILL.md')!;
    expect(parse(md.split('---')[1])).toEqual({ name: 'review-card', description: 'Review: "moth" #1' });
    expect(files.get(base + 'references/brand.md')).toBe('Crédit ✓\n');
    for (const [, path] of md.matchAll(/\]\(([^)]+)\)/g)) expect(files.has(base + path)).toBe(true);
  });
  it('blocks a real missing target until it is restored', () => {
    const broken = assembleSkill({ ...draft, broken: true });
    expect(broken.files.has('references/art.md')).toBe(false);
    expect(() => skillZip(broken)).toThrow('Missing references/art.md');
    expect(assembleSkill(draft).error).toBe('');
  });
  it.each(['', '../escape', '/root', 'space here', 'bad--name', 'con', 'ends-', '-start', 'a'.repeat(65)])(
    'rejects %s as a skill folder',
    (name) => {
      expect(() => skillZip(assembleSkill({ ...draft, name }))).toThrow();
    },
  );
  it('requires a description and three nonblank rules', () => {
    expect(assembleSkill({ ...draft, description: '  ' }).error).toBeTruthy();
    expect(assembleSkill({ ...draft, rules: { ...draft.rules, system: ' ' } }).error).toContain('system.md');
  });
});
