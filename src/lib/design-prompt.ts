import type prompts from '../data/design-prompts.json';

export type Topic = keyof typeof prompts;
export type Lesson = (typeof prompts)[Topic];
export type Mode = 'custom' | 'guided';

export function fieldsFor(lesson: Lesson) {
  return [{ label: 'Project name', hint: 'Your project or working title', example: 'R7 Orbit' }, ...lesson.fields];
}

export function formatPrompt(lesson: Lesson, mode: Mode, values: string[] = [], examples = false, checks = false) {
  const notes = fieldsFor(lesson).flatMap(({ label, hint }, i) => {
    const answer = values[i]?.trim();
    if (!answer && mode === 'guided') return [];
    return [`- ${label}: ${answer || '[' + hint + ']'}`];
  });
  const extras = [
    examples && 'Include one concrete example and explain how it follows the rules.',
    checks && 'Include a short checklist an agent can use to verify the result.',
    `Return the final draft as Markdown for ${lesson.output}.`,
  ].filter(Boolean);
  return [lesson[mode], notes.join('\n'), extras.join('\n')].filter(Boolean).join('\n\n');
}

export function worksheet(lesson: Lesson) {
  return (
    [
      '# ' + lesson.title,
      'Replace the brackets with your own details. Paste the prompt into your AI tool and attach any files you mention.',
      '## Custom prompt',
      formatPrompt(lesson, 'custom'),
      '## Guided interview',
      formatPrompt(lesson, 'guided'),
      '## R7 Orbit example prompt',
      formatPrompt(
        lesson,
        'custom',
        fieldsFor(lesson).map((f) => f.example),
      ),
      '## Sample output (illustrative excerpt)',
      '~~~markdown\n' + lesson.sample + '\n~~~',
      '## Follow-up prompts',
      ...lesson.followups.map((f) => '### ' + f.label + '\n\n' + f.prompt),
    ].join('\n\n') + '\n'
  );
}
