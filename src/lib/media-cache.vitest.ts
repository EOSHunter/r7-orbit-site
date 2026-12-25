import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { afterAll, describe, expect, it } from 'vitest';
import { encode, inParallel } from '../../scripts/media.mjs';

// The build keeps the pictures it made and copies them next time (scripts/media.mjs). Without that, the "Site builds" check made
// every picture again on every run and went over its 15 minutes on a slow GitHub machine (2026-12-25).
const root = mkdtempSync(join(tmpdir(), 'media-cache-'));
afterAll(() => rmSync(root, { recursive: true, force: true }));

const picture = (background: string) => sharp({ create: { width: 64, height: 48, channels: 3, background } }).png().toBuffer();
const recipe = { resize: { width: 32 }, format: 'webp', options: { quality: 78 } };

describe('encode', () => {
  it('reads back a picture it made before from the same bytes and recipe', async () => {
    const cache = join(root, 'same');
    const source = await picture('#8a6d3b');
    const first = await encode(source, recipe, cache);
    expect(await sharp(first).metadata()).toMatchObject({ width: 32, height: 24, format: 'webp' });
    const [file, ...others] = readdirSync(cache);
    expect(others).toEqual([]);
    // Marked, to tell a copy from a picture made again.
    writeFileSync(join(cache, file), 'from the cache');
    expect(String(await encode(source, recipe, cache))).toBe('from the cache');
  });

  it('makes a new one when the picture, a width or a quality changes', async () => {
    const cache = join(root, 'changed');
    const source = await picture('#8a6d3b');
    await encode(source, recipe, cache);
    await encode(await picture('#1c1a17'), recipe, cache);
    await encode(source, { ...recipe, resize: { width: 16 } }, cache);
    await encode(source, { ...recipe, options: { quality: 50 } }, cache);
    expect(readdirSync(cache)).toHaveLength(4);
  });

  it('makes the same picture several times at once (the repository has identical ones)', async () => {
    const cache = join(root, 'at-once');
    const source = await picture('#8a6d3b');
    const made = await Promise.all(Array.from({ length: 6 }, () => encode(source, recipe, cache)));
    expect(made.every((data) => data.equals(made[0]))).toBe(true);
    expect(readdirSync(cache)).toHaveLength(1);
  });

  it('gives the same bytes with and without the cache', async () => {
    const source = await picture('#8a6d3b');
    expect((await encode(source, recipe, join(root, 'bytes'))).equals(await encode(source, recipe))).toBe(true);
  });
});

describe('inParallel', () => {
  it('does every item once, never more than the limit at a time', async () => {
    const done: number[] = [];
    let running = 0;
    let most = 0;
    await inParallel([1, 2, 3, 4, 5, 6, 7], async (n: number) => {
      most = Math.max(most, ++running);
      await new Promise((resolve) => setTimeout(resolve, 5));
      running--;
      done.push(n);
    }, 3);
    expect(done.sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(most).toBe(3);
  });

  it('fails when one item fails, so a broken picture still stops the build', async () => {
    await expect(inParallel([1, 2, 3], async (n: number) => { if (n === 2) throw new Error('broken'); }, 2)).rejects.toThrow('broken');
  });
});
