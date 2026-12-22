import { expect, test } from 'vitest';
import { average, ranked } from './benchmark-scores';

test('a partial average ignores missing projects, including when the only rating is zero', () => {
  expect(average([0, null])).toBe(0);
  expect(average([9, 7, null])).toBe(8);
  expect(average([null, null])).toBeNull();
  expect(average([1, 2, 3, 4, 5, 6, 7, 8, 9])).toBe(5);
  for (const invalid of [-1, 11, NaN]) expect(average([5, invalid])).toBeNull();
});

test('equal displayed scores share rank, zero ranks ahead of unscored models', () => {
  expect(ranked([null, 0, 8.5, 8.501].map((score) => ({ score }))).map((r) => r.rank)).toEqual([1, 1, 3, null]);
});
