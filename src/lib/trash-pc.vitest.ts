import { describe, expect, it } from 'vitest';
import { GOAL, LEAST, MOST, gb, plan, safe, sum } from './trash-pc';

describe('the made-up PC', () => {
  const everything = sum(safe);
  it('reaches any goal the safe things can cover', () => {
    for (let goal = LEAST; goal <= MOST; goal++) {
      const total = sum(plan(goal).map((i) => safe[i]));
      if (goal <= everything) expect(total).toBeGreaterThanOrEqual(goal);
      else expect(total).toBeCloseTo(everything);
    }
  });
  it('does not tick everything for the starting goal', () => {
    expect(plan(GOAL).length).toBeLessThan(safe.length);
  });
  it('shows one decimal', () => {
    expect(gb(50.84)).toBe('50.8');
    expect(gb(31)).toBe('31.0');
  });
});
