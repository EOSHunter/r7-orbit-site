// The small Windows apps people download from the Tools page (/tools/), in the order it shows them.
// Each is also a project, and its page keeps the address /projects/<slug>/. To publish a new version, replace its file in
// public/downloads/: the address stays the same, and the page reads the size when the site is built.
export interface Tool {
  /** The project's file name in src/content/projects/. */
  slug: string;
  name: string;
  /** What it does, in one line, on the Tools page. */
  line: string;
  /** The installer, in public/downloads/. */
  file: string;
  /** Its character (overprint/tools/Mate.astro). */
  mate: 'bin' | 'switch' | 'spool' | 'clapper';
  /** Left off the Tools page. The app keeps its own page. */
  unlisted?: true;
}

export const TOOLS: Tool[] = [
  {
    slug: 'r7-trash-day',
    name: 'Trash Day',
    line: 'Finds the leftovers filling up your PC.',
    file: 'R7-Trash-Day-Setup.exe',
    mate: 'bin',
  },
  {
    slug: 'r7-still-running',
    name: 'Still Running',
    line: 'Switches off what your coding projects left running.',
    file: 'R7-Still-Running-Setup.exe',
    mate: 'switch',
  },
  {
    slug: 'r7-loose-ends',
    name: 'Loose Ends',
    line: 'Finds projects with work you never saved to Git.',
    file: 'R7-Loose-Ends-Setup.exe',
    mate: 'spool',
  },
  {
    slug: 'r7-showtime',
    name: 'Showtime',
    line: 'Tidies your desktop before you record your screen.',
    file: 'R7-Showtime-Setup.exe',
    mate: 'clapper',
    unlisted: true,
  },
];

export const isTool = (slug: string) => TOOLS.some((tool) => tool.slug === slug);
export const installerPath = (tool: Tool) => '/downloads/' + tool.file;
export const megabytes = (bytes: number) => (bytes / 1e6).toFixed(1) + ' MB';
