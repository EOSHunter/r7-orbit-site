const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('[data-mascot]');
if (hero) {
  const pivot = hero.querySelector('.r-pivot'),
    eyes = hero.querySelector('.r-eyes');
  let id = 0;
  const reset = () => {
    pivot.style.transform = '';
    eyes.style.transform = '';
  };
  motion.addEventListener('change', reset);
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || motion.matches || id) return;
      id = requestAnimationFrame(() => {
        id = 0;
        const box = hero.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight) return;
        const x = Math.tanh((e.clientX - box.left - box.width / 2) / 300),
          y = Math.tanh((e.clientY - box.top - box.height / 2) / 290);
        pivot.style.transform = 'translate(' + x * 13 + 'px,' + y * 11 + 'px) rotate(' + x * 4 + 'deg)';
        eyes.style.transform = 'translate(' + x * 31 + 'px,' + y * 25 + 'px)';
      });
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', reset);
}
// On a second origin or a local file, the global finder belongs to the main site.
const search = document.querySelector('.mast .search-toggle');
if (search && search.origin !== location.origin) {
  search.removeAttribute('aria-controls');
  search.addEventListener('click', (e) => e.stopImmediatePropagation(), true);
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.target.closest('input,textarea,[contenteditable],dialog')
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const box = document.querySelector('[data-guide-search]');
        if (box) box.focus();
        else search.focus();
      }
    },
    true,
  );
}

// Keep anchor links and the guide sidebars below the actual header as it wraps.
const dock = document.querySelector('.r-dock');
if (dock) {
  const sizeDock = () =>
    document.documentElement.style.setProperty('--relay-dock', Math.ceil(dock.getBoundingClientRect().height) + 'px');
  sizeDock();
  new ResizeObserver(sizeDock).observe(dock);
}
