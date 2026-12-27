// The made-up projects behind the copy of R7 Loose Ends on its page, and the drawing of its list. Nothing here reads a visitor's computer.
interface Project {
  name: string;
  files: number;
  commits: number;
  aside: number;
  /** Days since it was touched. */
  days: number;
  more: [string, string][];
  /** It has no online copy. */
  only?: boolean;
}
export const projects: Project[] = [
  {
    name: 'weather-widget',
    files: 3,
    commits: 0,
    aside: 0,
    days: 96,
    more: [['3 files not saved to Git', 'forecast.js, icons.css and README.md']],
  },
  {
    name: 'recipe-bot',
    files: 14,
    commits: 6,
    aside: 1,
    days: 81,
    more: [
      ['14 files not saved to Git', 'parser.py, units.py, test_units.py and 11 more'],
      ['6 commits not uploaded', 'On the branch metric-units'],
      ['1 set of changes set aside', 'Trying a new way to read recipes'],
    ],
  },
  {
    name: 'birthday-site',
    files: 0,
    commits: 2,
    aside: 0,
    days: 74,
    more: [['2 commits not uploaded', 'On the branch main']],
  },
  {
    name: 'space-game',
    files: 37,
    commits: 11,
    aside: 0,
    days: 58,
    more: [
      ['37 files not saved to Git', 'player.gd, asteroid.gd, level_04.tscn and 34 more'],
      ['11 commits not uploaded', '9 on the branch co-op, 2 on boss-fight'],
    ],
  },
  {
    name: 'garden-planner',
    files: 22,
    commits: 0,
    aside: 0,
    days: 33,
    only: true,
    more: [['22 files not saved to Git', 'beds.json, frost-dates.csv, map.svelte and 19 more']],
  },
  {
    name: 'portfolio-site',
    files: 8,
    commits: 1,
    aside: 0,
    days: 9,
    more: [
      ['8 files not saved to Git', 'index.astro, hero.css, about.md and 5 more'],
      ['1 commit not uploaded', 'On the branch new-hero'],
    ],
  },
  { name: 'quiz-night', files: 1, commits: 0, aside: 0, days: 1, more: [['1 file not saved to Git', 'round-3.json']] },
];

export type Sort = 'name' | 'files' | 'commits' | 'aside' | 'days';
export const columns: [Sort, string][] = [
  ['name', 'Project'],
  ['files', 'Files not saved to Git'],
  ['commits', 'Commits not uploaded'],
  ['aside', 'Changes set aside'],
  ['days', 'Last touched'],
];
const ago = (days: number) =>
  days < 2
    ? 'yesterday'
    : days < 14
      ? days + ' days ago'
      : days < 60
        ? Math.floor(days / 7) + ' weeks ago'
        : Math.floor(days / 30.4) + ' months ago';
export const forgotten = projects.filter((project) => project.days >= 14);

export const sorted = (sort: Sort) =>
  [...projects].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]) || b.days - a.days);

export function list(sort: Sort, open?: string): string {
  const cell = (n: number) => `<span class="plate n${n ? '' : ' no'}" aria-hidden="true">${n || '·'}</span>`;
  return sorted(sort)
    .map((project) => {
      const { name, files, commits, aside, only, days, more } = project;
      const parts = [
        files && `${files} not saved`,
        commits && `${commits} not uploaded`,
        aside && `${aside} set aside`,
        only && 'only on this PC',
      ];
      const details = `<ul class="more">${more.map(([what, where]) => `<li><b>${what}</b><p>${where}</p></li>`).join('')}${only ? '<li><p>This project has no online copy, which may be on purpose.</p></li>' : ''}</ul>`;
      return `<button type="button" class="loose" data-open="${name}" aria-expanded="${open === name}"><span class="who"><span class="plate">${name}</span><small>${parts.filter(Boolean).join(', ')}</small></span>${cell(files)}${only ? '<span class="here" aria-hidden="true">Only here</span>' : cell(commits)}${cell(aside)}<span class="when${days >= 14 ? ' old' : ''}">${ago(days)}</span></button>${open === name ? details : ''}`;
    })
    .join('');
}

export const todo = (sort: Sort) =>
  sorted(sort)
    .map(({ name, more }) => `[ ] ${name}\n` + more.map(([what, where]) => `    ${what}: ${where}`).join('\n'))
    .join('\n\n');
