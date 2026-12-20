import { saveGuide, loadGuides } from './lesson-guides';
import { assembleSkill, guideKeys, skillZip } from '../lib/skill-builder';

export function mountDesignLabs() {
  document.querySelectorAll<HTMLElement>('.dl[data-exercise]:not([data-ready])').forEach(mount);
}

function download(name: string, data: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function mount(root: HTMLElement) {
  const topic = root.dataset.exercise!;
  const find = <T extends HTMLElement = HTMLElement>(q: string) => root.querySelector<T>(q)!;
  const field = (key: string) => find<Field>('[data-value="' + key + '"]');
  const value = (key: string) => field(key).value.trim();
  const checked = (key: string) => (field(key) as HTMLInputElement).checked;
  const send = find<HTMLButtonElement>('[data-transfer]');
  const save = find<HTMLButtonElement>('[data-export]');
  const status = find('[data-result]');
  const builder = root.closest('article')?.querySelector<HTMLElement>('.pb[data-topic="' + topic + '"]');
  let answers: string[] = [];
  let doc = '';
  let broken = false;
  const pending = new Set<HTMLInputElement>();

  function result(message: string, warning = false) {
    if (status.textContent !== message) status.textContent = message;
    status.toggleAttribute('data-overflow', warning);
  }
  function brand() {
    const publication = value('publication');
    const byline = value('writer') + (checked('ai') ? ' · AI-written' : '');
    const credit = checked('credit');
    const rule = value('rule');
    find('[data-publication]').textContent = publication || 'Publication';
    find('[data-byline]').textContent = 'By ' + byline;
    find('[data-credit]').hidden = !credit;
    const correct = value('writer') === 'Orion' && checked('ai');
    result(
      !credit
        ? 'Unknown. Ask for the original writing credit.'
        : value('writer') !== 'Orion'
          ? 'Check the writer. Who wrote the story?'
          : !correct
            ? 'Orion wrote it. Add the AI-written label.'
            : 'Correct. The writer and label match the source.',
      !credit || !correct,
    );
    doc = '# ' + (publication || 'Publication') + ' · Brand guidelines\n\n## Article bylines\n\n' + rule;
    if (!rule) result('Enter a credit rule to save your guide.', true);
    save.disabled = !rule;
    answers = [
      publication,
      'Article cards for readers browsing stories.',
      'Check a story card against its source credit.',
      publication,
      '',
      rule,
    ];
  }
  function art() {
    const x = Number(value('x'));
    // The near edge of the rim is 169 − 2. The ball extends 37 + 2 from its center.
    const gap = 128 - x;
    const rule = value('rule');
    root.querySelectorAll('[data-ball]')[1].setAttribute('transform', 'translate(' + x + ' 89)');
    field('x').setAttribute(
      'aria-valuetext',
      gap > 0 ? gap + ' units of clearance' : 'Ball touches or overlaps the rim',
    );
    const note =
      gap > 0
        ? 'The ball clears the rim by ' + gap + ' units.'
        : 'The ball touches the rim. Move it left to make a gap.';
    result(rule ? note : 'Enter a rule to save your guide.', gap <= 0 || !rule);
    save.disabled = !rule;
    doc =
      '# Art bible · Basketball cover\n\n## Rule to repeat\n\n' +
      rule +
      '\n\n## Practice layout\n\nWide reference and square variation, each 320 units across. The square ball is centered ' +
      x +
      ' units from the left. ' +
      note;
    answers = [
      'Basketball cover',
      'A wide reference and a square version.',
      rule,
      'Keep the ball and hoop distinct.',
      'Square position ' + x + ' of 320. ' + note,
      'Practice diagrams. Verify the source and credit for any final artwork.',
    ];
  }
  function brief() {
    const target = value('target');
    const items = [
      [
        'Credits',
        'Brand Guidelines p. 8',
        'Check the screenshot and cover credits.',
        'Ask for the screenshot source and cover credit.',
      ],
      [
        'Both covers',
        'Art Bible p. 9',
        'Check for the raised boot in both the wide and square covers.',
        'Ask for both cover sizes before judging the crop.',
      ],
      [
        'HTML',
        'Design System p. 9',
        'Verify the title is HTML text outside the artwork.',
        'Ask for the HTML before deciding how the title is rendered.',
      ],
    ];
    const checks = items.map(
      ([label, guide, task, ask], i) =>
        guide + ' — ' + (checked('e' + i) ? task : label + ' missing. Mark unknown. ' + ask),
    );
    const supplied = items.filter((_, i) => checked('e' + i)).map((item) => item[0]);
    doc = [
      'Review ' + (target || '[work to review]') + ' without editing it.',
      'Evidence to supply: ' + (supplied.join(', ') || 'none') + '.',
      ...checks,
      'Report pass, fail or unknown for each check. Cite the evidence or name what you need.',
    ].join('\n\n');
    find<HTMLTextAreaElement>('[data-brief]').value = doc;
    result(
      supplied.length +
        ' of 3 checks have evidence selected. ' +
        (supplied.length === 3 ? 'Attach the files with the brief.' : 'Leave the others open.'),
      supplied.length !== 3,
    );
    answers = [target, target, ...checks, supplied.join(', ') || 'No evidence supplied yet.'];
  }
  function getSkill() {
    return assembleSkill({
      name: value('name'),
      description: value('description'),
      broken,
      rules: { brand: value('brand'), art: value('art'), system: value('system') },
    });
  }
  function skill() {
    const state = getSkill();
    find('[data-path]').textContent = state.path;
    find<HTMLTextAreaElement>('[data-main]').value = state.files.get('SKILL.md')!;
    find('[data-file="art"]').textContent = broken ? 'art.off' : 'art.md';
    find('[data-break]').textContent = broken ? 'Restore art link' : 'Break art link';
    save.disabled = !!state.error || pending.size > 0;
    result(
      pending.size ? 'Reading your guide…' : state.error || 'Ready · 4 files, 3 guide links checked.',
      save.disabled,
    );
    answers = [
      state.name,
      state.name,
      state.description,
      guideKeys.map((k) => 'references/' + k + '.md — ' + value(k)).join('\n'),
      'Stop if a guide is missing or the rules conflict. Leave files unchanged.',
      'Pass, fail or unknown with evidence and the smallest fix.',
    ];
  }
  const update = ({ brand, art, brief, skill } as Record<string, () => void>)[topic];
  const fields = root.querySelectorAll<Field>('[data-value]');
  for (const el of fields) el.addEventListener('input', update);
  function view(key: string) {
    root.querySelectorAll<HTMLElement>('[data-panel]').forEach((el) => (el.hidden = el.dataset.panel !== key));
    root
      .querySelectorAll<HTMLElement>('[data-file]')
      .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.file === key)));
  }
  if (topic === 'art' || topic === 'brand') saveGuide(root, topic, () => (save.disabled ? '' : doc));
  if (topic === 'skill') {
    loadGuides(root, update);
    root
      .querySelectorAll<HTMLElement>('[data-file]')
      .forEach((el) => el.addEventListener('click', () => view(el.dataset.file!)));
    find('[data-break]').addEventListener('click', () => {
      broken = !broken;
      update();
    });
    for (const input of root.querySelectorAll<HTMLInputElement>('[data-import]')) {
      input.addEventListener('change', async () => {
        const file = input.files?.[0];
        if (!file) return;
        const message = input.closest('[data-panel]')!.querySelector('.dl-import-status')!;
        const target = field(input.dataset.import!);
        const previous = target.value;
        pending.add(input);
        update();
        try {
          if (file.size > 1024 * 1024 || !/\.(md|txt)$/i.test(file.name)) throw Error();
          const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
          if (input.files?.[0] !== file) return;
          if (!text.trim() || text.includes('\0')) throw Error();
          if (previous !== target.value) {
            message.textContent = 'Your edits were kept. Select the file again to replace them.';
            return;
          }
          target.value = text;
          target.dispatchEvent(new Event('input'));
          message.textContent = 'Loaded ' + file.name + '.';
        } catch {
          if (input.files?.[0] === file)
            message.textContent = 'Choose a nonempty UTF-8 .md or .txt file up to 1 MiB. Your guide is unchanged.';
        } finally {
          if (input.files?.[0] === file) {
            input.value = '';
            pending.delete(input);
            update();
          }
        }
      });
    }
  }
  if (topic === 'brief') {
    find('[data-copy-brief]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(doc);
        result('Brief copied.');
      } catch {
        const preview = find<HTMLTextAreaElement>('[data-brief]');
        preview.focus();
        preview.select();
        result('Brief selected. Use your device’s Copy command.');
      }
    });
  }
  find('[data-start]').addEventListener('click', () => {
    for (const el of fields) {
      if (el instanceof HTMLSelectElement) el.selectedIndex = 0;
      else if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = el.defaultChecked;
      else el.value = el.defaultValue;
    }
    pending.clear();
    root.querySelectorAll<HTMLInputElement>('[data-import]').forEach((el) => (el.value = ''));
    root.querySelectorAll<HTMLElement>('.dl-import-status').forEach((el) => (el.textContent = ''));
    broken = false;
    view('main');
    update();
  });
  save.addEventListener('click', () => {
    update();
    if (save.disabled) return;
    if (topic === 'skill') {
      const state = getSkill();
      download(state.name + '.zip', skillZip(state), 'application/zip');
    } else download(save.dataset.export!, doc + '\n', 'text/markdown;charset=utf-8');
  });
  if (builder) {
    send.hidden = false;
    send.addEventListener('click', () => builder.dispatchEvent(new CustomEvent('lesson-example', { detail: answers })));
  }
  find('[data-start]').hidden = false;
  find('.dl-fallback').hidden = true;
  find('.dl-live').hidden = false;
  root.dataset.ready = '';
  update();
}
