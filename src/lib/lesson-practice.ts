export function contextBudget(attachments: number, reply: number) {
  const used = 14 + 30 + attachments + reply;
  const left = 100 - used;
  return {
    used,
    left,
    label:
      left < 0
        ? `${-left} over the limit. Reduce attachments or the reply.`
        : left === 0
          ? 'Exact fit. All 100 units are in use.'
          : `${left} free out of 100.`,
  };
}

type Batch = { correct: number; cost: number };

export function compareBatches(minimum: number, a: Batch, b: Batch) {
  const passA = a.correct >= minimum;
  const passB = b.correct >= minimum;
  if (!passA && !passB)
    return 'Neither model meets the minimum. Try a different model or revise the instructions and retest both.';
  if (!passA || !passB) return `Only model ${passA ? 'A' : 'B'} meets the minimum.`;
  if (a.cost === b.cost) return 'Both meet the minimum at the same cost. Compare the errors each one made.';
  return `Both meet the minimum. Model ${a.cost < b.cost ? 'A' : 'B'} costs $${Math.abs(a.cost - b.cost).toFixed(2)} less per batch.`;
}

export function projectRules(name: string, rules: string) {
  const items = rules
    .split(/\r?\n/)
    .map((s) => s.trim().replace(/^[-*+]\s+/, ''))
    .filter(Boolean);
  if (!name.trim() || !items.length) return '';
  return '# ' + name.trim() + '\n\n' + items.map((s) => '- ' + s).join('\n') + '\n';
}
