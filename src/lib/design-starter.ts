// Build a small, deterministic ZIP from the same lessons the reader uses.
// Only rendered builders carry a download, so drafts cannot publish a separate asset.
import { textZip } from './text-zip';
import { deflateRawSync } from 'node:zlib';
import prompts from '../data/design-prompts.json';
import { worksheet } from './design-prompt';

const source = import.meta.glob('../../tools/design-starter/**/*.{md,html}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function starterFiles() {
  const files = new Map<string, string>();
  for (const [path, text] of Object.entries(source)) {
    files.set(path.split('/design-starter/')[1], text.replace(/\r\n/g, '\n'));
  }
  Object.values(prompts).forEach((lesson, i) => {
    files.set(`prompts/0${i + 1}-${lesson.output}`, worksheet(lesson));
  });
  return files;
}

export function starterArchive() {
  return Buffer.from(textZip(starterFiles(), data => deflateRawSync(data)));
}
