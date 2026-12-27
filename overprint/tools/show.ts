// The made-up desktop behind the demo on R7 Showtime's page.
export const shapes = {
  folder: '<path d="M3 10h16l4 5h20v25H3z" fill="var(--op-ticket)" stroke="var(--op-key)" stroke-width="3"/>',
  page: '<path d="M9 3h20l9 9v31H9z" fill="var(--op-stock)" stroke="var(--op-key)" stroke-width="3"/><path d="M15 20h16M15 27h16M15 34h10" stroke="var(--op-key)" stroke-width="3"/>',
  bin: '<path d="M9 13h28l-3 30H12z" fill="var(--op-ice)" stroke="var(--op-key)" stroke-width="3"/><path d="M5 11h36M17 6h12" stroke="var(--op-key)" stroke-width="4"/>',
};
export const icons: [keyof typeof shapes, string][] = [
  ['bin', 'Recycle Bin'],
  ['folder', 'New folder'],
  ['folder', 'New folder (2)'],
  ['page', 'final'],
  ['page', 'final FINAL'],
  ['page', 'use this one'],
  ['folder', 'old desktop'],
  ['page', 'do not open'],
];
export const cards = [
  "Hey! Today I'm showing you the app I built this week.",
  "It finds what's filling up your PC and helps you clear it out.",
  '(Press the big yellow button. Wait for it.)',
];
