// Keep the numbering on the proof sheet, in the directory and on every profile in sync.
const drawings = import.meta.glob<string>('./icons/*.svg', { eager: true, query: '?url&no-inline', import: 'default' });
const source = import.meta.glob<string>('./icons/*.svg', { eager: true, query: '?raw', import: 'default' });
export const order = ['r7', 'pulsar', 'orion', 'kepler', 'hubble', 'mercury', 'pictor', 'parallax', 'vega'];

export const number = (n: number) => String(n).padStart(2, '0');

export function mark(slug: string) {
  const file = './icons/' + slug + '.svg';
  const avatar = drawings[file];
  const avatarAlt = source[file]?.match(/<desc\b[^>]*>([^<]+)<\/desc>/)?.[1];
  if (!avatar || !avatarAlt) throw new Error('Missing illustration or description for ' + slug);
  return { avatar, avatarAlt };
}
