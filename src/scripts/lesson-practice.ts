import { compareBatches, contextBudget, projectRules } from '../lib/lesson-practice';

export function mountLessonPractice() {
  document.querySelectorAll<HTMLElement>('[data-practice]:not([data-ready])').forEach((root) => {
    const form = root.querySelector('form');
    if (!form) return;
    const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
    const input = (name: string) => find<HTMLInputElement>(`[name="${name}"]`);
    const number = (name: string) => input(name).valueAsNumber;
    const status = find('.lab-status');
    const reset = find('.lab-reset');
    function report(message: string, error = false) {
      status.hidden = !message;
      status.textContent = message;
      status.toggleAttribute('data-overflow', error);
    }

    let update: () => void;
    switch (root.dataset.practice) {
      case 'context':
        update = () => {
          for (const name of ['attachments', 'reply']) {
            find(`[data-share="${name}"]`).style.width = number(name) + '%';
            input(name).closest('label')!.querySelector('strong')!.textContent = input(name).value;
          }
          const result = contextBudget(number('attachments'), number('reply'));
          report(result.label, result.left < 0);
        };
        break;
      case 'models':
        update = () => {
          if (!form.checkValidity()) {
            report('Enter whole scores from 0 to 10 and costs of zero or more in dollars and cents.', true);
            return;
          }
          const batch = (id: string) => ({ correct: number('correct' + id), cost: number('cost' + id) });
          report(compareBatches(number('minimum'), batch('A'), batch('B')));
        };
        break;
      case 'rules':
        update = () => {
          const markdown = projectRules(input('project').value, find<HTMLTextAreaElement>('textarea').value);
          const link = find<HTMLAnchorElement>('[download]');
          find('[data-preview]').textContent = markdown;
          link.hidden = !markdown;
          link.href = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(markdown);
          report(markdown ? '' : 'Enter a project name and at least one rule to download the file.', !markdown);
        };
        break;
      case 'loop': {
        const steps = [...root.querySelectorAll<HTMLElement>('.practice-step')];
        const next = find('.practice-next');
        let index = 0;
        function show(i: number) {
          index = i;
          steps.forEach((step, n) => {
            step.hidden = n !== i;
          });
          next.hidden = true;
          report('');
          root.querySelectorAll('[data-selected]').forEach((el) => el.removeAttribute('data-selected'));
        }
        for (const step of steps) {
          step.querySelectorAll<HTMLButtonElement>('[data-answer]').forEach((button) => {
            button.addEventListener('click', () => {
              const pass = button.dataset.answer === 'yes';
              step.querySelector('[data-selected]')?.removeAttribute('data-selected');
              button.dataset.selected = pass ? 'pass' : 'retry';
              report((pass ? 'Correct. ' : 'Try again. ') + button.dataset.feedback, !pass);
              next.hidden = !pass;
              next.querySelector('button')!.textContent =
                index === steps.length - 1 ? 'Try again from the start' : 'Next step';
            });
          });
        }
        next.querySelector('button')!.addEventListener('click', () => {
          show((index + 1) % steps.length);
          steps[index].querySelector<HTMLElement>('.practice-question')!.focus();
        });
        update = () => show(0);
        break;
      }
      default:
        return;
    }

    form.addEventListener('submit', (event) => event.preventDefault());
    form.addEventListener('input', update);
    reset.addEventListener('click', () => {
      form.reset();
      update();
    });
    update();
    root.dataset.ready = '';
    form.hidden = reset.hidden = root.hidden = false;
  });
}
