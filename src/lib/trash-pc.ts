// R7 Trash Day's page (overprint/trash/): the made-up PC behind its working copy of the app. Nothing here reads a visitor's computer.
export interface Find {
  gb: number;
  name: string;
  note: string;
  /** How annoying it is to get back: 0 is nothing, 3 is a reinstall. */
  hassle: number;
}
export const safe: Find[] = [
  { gb: 18.6, name: 'Game engine cache', note: 'The engine makes it again. Your next project load will be slow once.', hassle: 2 },
  { gb: 14.2, name: 'Code packages in 6 old projects', note: 'One install command brings them back.', hassle: 2 },
  { gb: 11.9, name: 'Video preview files', note: 'Your editor makes them again when you open the project.', hassle: 2 },
  { gb: 7.7, name: 'Python setups in 3 old projects', note: 'You would reinstall them if you go back to those projects.', hassle: 3 },
  { gb: 6.1, name: 'Browser and app caches', note: 'Some pages load slower the first time.', hassle: 1 },
  { gb: 5.2, name: 'Temp files older than a week', note: 'Nothing is using them.', hassle: 0 },
  { gb: 3.4, name: 'Graphics cache', note: 'Games rebuild it. The first launch may stutter.', hassle: 1 },
];
export const call: Find[] = [
  { gb: 31, name: 'Render frames from 2 finished videos', note: 'The videos stay. You would have to render again to change a shot.', hassle: 0 },
  { gb: 26.5, name: '3 AI models unused since August', note: 'You can download them again if they are still offered.', hassle: 0 },
  { gb: 22.4, name: '9 old test builds of your game', note: 'Those exact builds are gone. Your project files stay.', hassle: 0 },
  { gb: 8.3, name: 'AI agent chat logs', note: 'You could not reopen those old chats.', hassle: 0 },
];
export const odd: Find = { gb: 17.2, name: 'Documents \\ Vault 2019', note: "It's big, and nothing has touched it since March 2021.", hassle: 0 };

export const DISK = 931;
export const FREE = 71.4;
export const GOAL = 50;
export const LEAST = 5;
export const MOST = 150;
export const stops = [10, 25, 50, 100, 150];

export const gb = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
export const sum = (list: Find[]) => list.reduce((total, find) => total + find.gb, 0);

/** The least annoying set of safe things that reaches the goal without going far over it (all of them when it can't). */
export function plan(goal: number): number[] {
  let best: { picks: number[]; cost: number } | undefined;
  for (let mask = 1; mask < 1 << safe.length; mask++) {
    const picks = safe.map((_, i) => i).filter((i) => (mask >> i) & 1);
    const total = sum(picks.map((i) => safe[i]));
    if (total < goal) continue;
    const cost = picks.reduce((n, i) => n + safe[i].hassle, 0) + (total - goal) * 0.35;
    if (!best || cost < best.cost) best = { picks, cost };
  }
  return best?.picks ?? safe.map((_, i) => i);
}
