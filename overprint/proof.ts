const main = document.querySelector('main')!;
const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
const proofs = Array.from(document.querySelectorAll<HTMLButtonElement>('.proof'));
let selected = 0;

for (const group of document.querySelectorAll<HTMLElement>('[data-control]')) {
  const choices = group.querySelectorAll('button');
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      main.dataset[group.dataset.control!] = choice.dataset.value;
      choices.forEach((item) => item.setAttribute('aria-pressed', String(item === choice)));
    });
  }
}

function draw(index: number) {
  selected = (index + proofs.length) % proofs.length;
  const proof = proofs[selected];
  const draft = proof.querySelector<HTMLImageElement>('.draft')!;
  const live = proof.querySelector<HTMLImageElement>('.live')!;
  const focus = main.dataset.set === 'live' ? live : draft;
  const big = dialog.querySelector<HTMLImageElement>('.big')!;
  big.src = focus.src;
  big.alt = focus.alt;
  dialog.querySelector('.index')!.textContent =
    (focus === draft ? 'Overprint' : 'Current') + ' / ' + proof.querySelector('.number')!.textContent;
  dialog.querySelector('#detail-title')!.textContent = proof.querySelector('.name')!.textContent;
  dialog.querySelector('.job')!.textContent = proof.querySelector('.role')!.textContent;
  for (const img of dialog.querySelectorAll<HTMLImageElement>('table img')) {
    const version = img.classList.contains('draft') ? draft : live;
    img.src = version.src;
    img.alt = version.alt;
  }
  const save = dialog.querySelector<HTMLAnchorElement>('.save')!;
  save.href = draft.src;
  save.download = 'orbit-' + proof.dataset.slug + '.svg';
  save.hidden = focus !== draft;
}
proofs.forEach((proof, i) =>
  proof.addEventListener('click', () => {
    draw(i);
    dialog.showModal();
    dialog.scrollTop = 0;
  }),
);
for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-step]')) {
  button.addEventListener('click', () => draw(selected + Number(button.dataset.step)));
}
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    draw(selected + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
export {};
