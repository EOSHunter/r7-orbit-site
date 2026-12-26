import type { Hit } from './index-data';
const labels: Record<string, string> = {
  news: 'News',
  learn: 'Guide',
  blog: 'Blog',
  vlogs: 'Vlog',
  projects: 'Project',
  agents: 'Agent',
  repos: 'Repo',
};
let pending: Promise<Hit[]> | undefined;
function data() {
  return (pending ??= fetch('/overprint/find.json')
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<Hit[]>;
    })
    .catch((err) => {
      pending = undefined;
      throw err;
    }));
}
function clean(str: string) {
  return str
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}
function ranked(rows: Hit[], q: string) {
  if (!q) {
    // One recent story per desk, then fill from the wire.
    const highlights = new Set<Hit>();
    for (const type of ['blog', 'news', 'projects', 'learn', 'vlogs']) {
      const hit = rows.find((r) => r.type === type);
      if (hit) highlights.add(hit);
    }
    return [...new Set([...highlights, ...rows])];
  }
  const words = q.split(' ');
  return rows
    .map((row) => {
      const title = clean(row.title);
      const hay = title + ' ' + clean(row.type + ' ' + labels[row.type] + ' ' + row.extra);
      const score =
        title === q
          ? 100
          : title.includes(q)
            ? 50
            : words.every((w) => title.includes(w))
              ? 30
              : words.every((w) => hay.includes(w))
                ? 1 + words.filter((w) => title.includes(w)).length
                : 0;
      return { row, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.row);
}
export function setupFinder(el: HTMLElement) {
  const page = el.dataset.mode === 'page';
  const input = el.querySelector('input')!;
  const form = el.querySelector('form')!;
  const template = el.querySelector('template')!;
  const list = el.querySelector('ul')!;
  const count = el.querySelector<HTMLElement>('[role=status]')!;
  const more = el.querySelector<HTMLButtonElement>('.more-results')!;
  const all = el.querySelector<HTMLAnchorElement>('.result-action')!;
  let index: Hit[] | undefined;
  let limit = page ? 12 : 6;
  function render() {
    if (!index) return;
    const q = clean(input.value);
    const hits = ranked(index, q);
    const next = document.createDocumentFragment();
    for (const row of hits.slice(0, limit)) {
      const item = template.content.firstElementChild!.cloneNode(true) as HTMLLIElement;
      const link = item.querySelector('a')!;
      const img = item.querySelector('img')!;
      link.href = row.href;
      img.src = row.thumbnail;
      img.classList.toggle('square', row.portrait);
      item.querySelector('strong')!.textContent = row.title;
      item.querySelector('b')!.textContent = labels[row.type] || row.type;
      item.querySelector('.result-meta span')!.textContent = row.date;
      next.appendChild(item);
    }
    list.replaceChildren(next);
    list.removeAttribute('aria-busy');
    count.textContent = q
      ? hits.length
        ? hits.length + ' ' + (hits.length === 1 ? 'result' : 'results')
        : 'No matches. Try a different search.'
      : 'Recent from each section';
    more.hidden = !page || limit >= hits.length;
    all.hidden = page || !q || limit >= hits.length;
    all.href = '/search/?' + new URLSearchParams({ q: input.value.trim() });
  }
  async function start() {
    if (!index) {
      count.textContent = 'Searching…';
      try {
        index = await data();
      } catch {
        list.removeAttribute('aria-busy');
        count.textContent = 'Search unavailable. Try again.';
        return;
      }
    }
    render();
  }
  function sync() {
    input.value = new URLSearchParams(location.search).get('q') || '';
    limit = 12;
    void start();
  }
  if (page) {
    sync();
    window.addEventListener('popstate', sync);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = new URL(location.href);
      if (input.value.trim()) url.searchParams.set('q', input.value.trim());
      else url.searchParams.delete('q');
      history.pushState(null, '', url);
      void start();
    });
  }
  input.addEventListener('input', () => {
    limit = page ? 12 : 6;
    void start();
  });
  more.addEventListener('click', () => {
    const first = limit;
    limit += 12;
    render();
    list.querySelectorAll('a')[first]?.focus();
  });
  el.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const options = [input, ...list.querySelectorAll('a')];
    const i = options.findIndex((a) => a === e.target);
    if (i < 0) return;
    e.preventDefault();
    options[Math.max(0, Math.min(options.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
  });
  return () => {
    input.focus({ preventScroll: true });
    void start();
  };
}
