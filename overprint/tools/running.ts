// The made-up PC behind the copy of R7 Still Running on its page, and the drawing of its window. Nothing here reads a visitor's computer.
interface Row {
  name: string;
  why: string;
  mb: number;
  port?: number;
  /** Opens in a browser, so its address is a link in the real app. */
  web?: boolean;
  left?: boolean;
}
export const projects: { name: string; rows: Row[] }[] = [
  {
    name: 'portfolio-site',
    rows: [
      {
        name: 'Vite server',
        why: "Started from a terminal 20 minutes ago. It's open in your browser.",
        mb: 286,
        port: 5173,
        web: true,
      },
      {
        name: 'Vite server',
        why: 'Started 3 days ago. What launched it has closed.',
        mb: 412,
        port: 5174,
        web: true,
        left: true,
      },
    ],
  },
  {
    name: 'space-game',
    rows: [
      { name: 'Web server', why: 'Started from a terminal 2 hours ago.', mb: 198, port: 8000, web: true },
      {
        name: 'Python script, build_assets.py',
        why: 'Started yesterday. What launched it has closed.',
        mb: 640,
        left: true,
      },
    ],
  },
  {
    name: 'recipe-bot',
    rows: [
      {
        name: 'Postgres database',
        why: 'Started 5 days ago. Nothing is connected to it.',
        mb: 154,
        port: 5432,
        left: true,
      },
    ],
  },
];

export interface State {
  /** The programs that are off, by number. */
  off: number[];
  /** The one being asked about. */
  asking?: number;
  /** Asking about everything left behind. */
  all?: boolean;
}
const rows = projects.flatMap((project) => project.rows);
const size = (mb: number): [string, string] => (mb > 999 ? [(mb / 1024).toFixed(1), 'GB'] : [String(mb), 'MB']);
const isOn = (state: State, i: number) => !state.off.includes(i);
export const leftBehind = (state: State) => rows.flatMap((row, i) => (row.left && isOn(state, i) ? [i] : []));
export const anyOn = (state: State) => state.off.length < rows.length;

export function list(state: State): string {
  let i = -1;
  const row = (one: Row, project: string) => {
    i++;
    const on = isOn(state, i);
    const asking = state.asking === i;
    const [amount, unit] = size(one.mb);
    const why = asking
      ? "Stop it? Anything it hasn't saved is lost."
      : on
        ? one.why
        : 'Stopped. Flip it back to start it again.';
    const end = asking
      ? `<div class="sure"><button type="button" class="sm go" data-yes="${i}">Stop it</button><button type="button" class="sm" data-keep="${i}">Not now</button></div>`
      : on && one.port
        ? `<span class="addr${one.web ? ' web' : ''}">${one.web ? 'localhost:' : 'port '}${one.port}</span>`
        : '<span class="none"></span>';
    return `<div class="run${on ? '' : ' off'}"><button type="button" class="sw" role="switch" data-flip="${i}" aria-checked="${on}" aria-label="${one.name} in ${project}, number ${i + 1}"></button><div><b>${one.name}</b>${on && one.left ? '<span class="tag">Left behind</span>' : ''}<p>${why}</p></div>${end}<span class="mem">${amount}<small>${unit}</small></span></div>`;
  };
  return projects
    .map(
      (project) =>
        `<h3 class="proj plate">${project.name}</h3>` + project.rows.map((one) => row(one, project.name)).join(''),
    )
    .join('');
}

export function words(state: State) {
  const count = rows.length - state.off.length;
  const left = leftBehind(state);
  const one = left.length === 1;
  const total = (which: number[]) => size(which.reduce((sum, i) => sum + rows[i].mb, 0)).join(' ');
  return {
    title: count ? `<b>${count}</b> still running` : 'All quiet',
    big: left.length ? `${left.length} left behind` : count ? 'Nothing left behind' : 'Good night',
    say: state.all
      ? `Stop ${one ? 'it' : 'all ' + left.length}? Anything ${one ? "it hasn't" : "they haven't"} saved is lost.`
      : left.length
        ? `What launched ${one ? 'it' : 'them'} is gone. Stopping ${one ? 'it' : 'them'} frees about ${total(left)} of memory.`
        : `You freed about ${total(state.off)} of memory.`,
    stop: !left.length
      ? 'Start over'
      : state.all
        ? `Yes, stop ${one ? 'it' : 'them'}`
        : one
          ? 'Stop this one'
          : `Stop these ${left.length}`,
    keep: one ? 'Keep it running' : 'Keep them running',
  };
}
