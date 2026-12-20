import { describe, it, expect } from 'vitest';
import { inflateRawSync, crc32 } from 'node:zlib';
import prompts from '../data/design-prompts.json';
import { fieldsFor, formatPrompt, worksheet } from './design-prompt';
import { starterArchive, starterFiles } from './design-starter';

describe('design lessons', () => {
  it.each(Object.values(prompts))('prepares a template and an interview for $output', (lesson) => {
    const answer = 'An example <project> & its name';
    const custom = formatPrompt(lesson, 'custom', [answer], true, true);
    expect(custom).toContain(answer);
    expect(custom).toContain('[' + lesson.fields[0].hint + ']');
    expect(custom).toContain('checklist');
    expect(custom).toContain('concrete example');
    const interview = formatPrompt(lesson, 'guided', [answer, ' ']);
    expect(interview).toContain(answer);
    expect(interview).not.toContain(lesson.fields[0].label);
    expect(interview).toContain(lesson.output);
    const sheet = worksheet(lesson);
    expect(sheet).toContain(
      formatPrompt(
        lesson,
        'custom',
        fieldsFor(lesson).map((f) => f.example),
      ),
    );
    expect(sheet).toContain('~~~markdown\n' + lesson.sample + '\n~~~');
    for (const follow of lesson.followups) expect(sheet).toContain(follow.prompt);
  });

  it('packs the full starter kit and keeps every worksheet in sync', () => {
    const archive = starterArchive();
    const files = starterFiles();
    expect(files.size).toBe(15);
    expect(files.has('START-HERE.md')).toBe(true);
    for (const name of ['brand', 'art', 'system'])
      expect(files.has('examples/review-story-card/references/' + name + '.md')).toBe(true);
    let i = archive.readUInt32LE(archive.length - 6);
    const seen = new Set<string>();
    while (archive.readUInt32LE(i) === 0x02014b50) {
      const length = archive.readUInt16LE(i + 28);
      const name = archive.toString('utf8', i + 46, i + 46 + length);
      const start = archive.readUInt32LE(i + 42) + 30 + length;
      const bytes = inflateRawSync(archive.subarray(start, start + archive.readUInt32LE(i + 20)));
      expect(crc32(bytes)).toBe(archive.readUInt32LE(i + 16));
      expect(bytes.toString()).toBe(files.get(name));
      seen.add(name);
      i += 46 + length;
    }
    expect(seen.size).toBe(files.size);
  });
});
