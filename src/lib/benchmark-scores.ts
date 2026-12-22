export function isScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 10;
}

// Equal weight per scored project. A missing run contributes neither a zero nor a vote.
export function average(scores: (number | null)[]) {
  const rated = scores.filter(isScore);
  if (!rated.length || scores.some((s) => s !== null && !isScore(s))) return null;
  return rated.reduce((total, score) => total + score, 0) / rated.length;
}

export const formatted = (score: number | null) => (score == null ? '—' : score.toFixed(2));

export function ranked<T extends { score: number | null }>(rows: T[]) {
  const sorted = [...rows].sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  return sorted.map((row) => ({
    ...row,
    rank: row.score === null ? null : 1 + sorted.findIndex((other) => formatted(other.score) === formatted(row.score)),
  }));
}
