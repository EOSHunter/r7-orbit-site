import { textZip } from './text-zip';

export const guideKeys = ['brand', 'art', 'system'] as const;
export type Guide = (typeof guideKeys)[number];
export interface SkillDraft {
  name: string;
  description: string;
  rules: Record<Guide, string>;
  broken: boolean;
}

export function assembleSkill(draft: SkillDraft) {
  const name = draft.name.trim();
  const description = draft.description.trim();
  // Quote user-supplied scalars so names like "on" and punctuation in the
  // description round-trip as strings in YAML parsers.
  const skill = [
    '---',
    'name: ' + JSON.stringify(name),
    'description: ' + JSON.stringify(description),
    '---',
    '',
    'Review the supplied work against all three guides. Leave files unchanged.',
    'Read these files relative to this skill folder.',
    '',
    '- [Brand guidelines](references/brand.md)',
    '- [Art bible](references/art.md)',
    '- [Design system](references/system.md)',
    '',
    'Stop and name any missing guide. If two rules clash, quote both and ask which to use.',
    '',
    'For each rule, cite its guide, identify the evidence and report pass, fail or unknown.',
    'Suggest the smallest fix for a failure. For an unknown, ask for the missing evidence.',
    '',
  ].join('\n');
  const path = '.agents/skills/' + name + '/';
  const files = new Map<string, string>([['SKILL.md', skill]]);
  for (const key of guideKeys) {
    const file = draft.broken && key === 'art' ? 'art.off' : key + '.md';
    files.set('references/' + file, draft.rules[key].trim() + '\n');
  }
  const links = [...skill.slice(skill.indexOf('\n---\n') + 5).matchAll(/\]\((references\/[a-z]+\.md)\)/g)].map(
    (m) => m[1],
  );
  const missing = links.find((file) => !files.has(file));
  const empty = guideKeys.find((key) => !draft.rules[key].trim());
  let error = '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64)
    error = 'Use 1–64 lowercase letters or digits with single hyphens between words.';
  else if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(name))
    error = 'Choose a different name. Windows reserves this folder name.';
  else if (!description || description.length > 1024 || /[<>]/.test(description))
    error = 'Describe when to use this skill in 1–1,024 characters without angle brackets.';
  else if (empty) error = 'Add a rule to references/' + empty + '.md.';
  else if (missing) error = 'Missing ' + missing + '. Restore the link before downloading.';
  else if (new Set(links).size !== 3) error = 'Expected three distinct guide links.';
  return { name, description, path, files, error };
}

export function skillZip(skill: ReturnType<typeof assembleSkill>) {
  if (skill.error) throw new Error(skill.error);
  return textZip(new Map([...skill.files].map(([name, text]) => [skill.path + name, text])));
}
