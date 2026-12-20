import example from '../../tools/design-starter/examples/cards.html?raw';
import { escapeHtml } from './article-brand';

export interface CardSettings {
  wrap: boolean;
  frame: 'ink' | 'cobalt';
  third?: string;
}

// Start from the kit's working example. Show the exported CSS under the preview.
export const originalNames = Array.from(example.matchAll(/<p class="file">([^<]+)<\/p>/g), (match) => match[1]);
const template = example.replaceAll('\r\n', '\n');

export function cardExample({ wrap, frame, third }: CardSettings) {
  const extra = third === undefined ? '' : third.trim() || 'square.webp';
  const names = extra ? [...originalNames, extra] : originalNames;
  const html = template
    .replace('--frame: var(--ink)', '--frame: var(--' + frame + ')')
    .replace('    overflow-wrap: anywhere;\n', wrap ? '    overflow-wrap: anywhere;\n' : '')
    .replace('</html>', () => (extra ? '<p class="file">' + escapeHtml(extra) + '</p>\n' : '') + '</html>');
  const css = html.split('<style>')[1].split('</style>')[0].trim();
  const styles = 'Use --frame for the border (' + frame + ') and --label for the filename (ink).';
  const purpose = 'Use .file to show a filename, including its extension.';
  const check = 'Keep cover.webp on one line. Wrap long names inside the border so the extension stays visible.';
  const rule = wrap
    ? 'Keep overflow-wrap: anywhere on .file.'
    : 'Wrapping is off in this example. Add overflow-wrap: anywhere to .file to fix the overflow.';
  const guide =
    [
      '# File card',
      purpose,
      '## Shared styles',
      styles,
      rule,
      '## Check the example',
      'Open cards.html. ' +
        check +
        ' Change the frame color and check that all borders change together while the text stays dark.',
      'Test with these ' + names.length + ' filenames.',
      names.map((name) => '    ' + name).join('\n'),
    ].join('\n\n') + '\n';
  const answers = [
    'File cards',
    purpose,
    'The .file component in cards.html. ' + rule,
    styles,
    'Test these names at narrow widths: ' + names.join(', ') + '.',
    check + ' Only the border should change color.',
  ];
  return { names, css, html, guide, answers };
}
