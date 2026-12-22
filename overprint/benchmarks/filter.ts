const picker = document.querySelector<HTMLDetailsElement>('.project-picker');
if (picker) {
  const dismiss = (event: Event) => {
    if (event.target instanceof Node && !picker.contains(event.target)) picker.open = false;
  };
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  picker.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary')?.focus();
    }
  });
}
export {};
