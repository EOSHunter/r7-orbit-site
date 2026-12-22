import projects from './projects.json';
import { isScore } from '../../src/lib/benchmark-scores';

export { projects };
export type Model = { modelKey: string; label: string; provider: string; effort: string };
export type Result = Model & {
  model: string;
  project: string;
  promptHash: string;
  revision: string;
  release: string;
  score: number;
  note: string;
  screenshot: string;
  playUrl: string | null;
};
const records = import.meta.glob<Result>('../../src/data/benchmarks/*.json', { eager: true, import: 'default' });
export const results = Object.values(records);
for (const result of results) {
  const project = projects.find((p) => p.id === result.project);
  if (
    !project ||
    project.promptHash !== result.promptHash ||
    project.revision !== result.revision ||
    !/^[a-z0-9-]+$/.test(result.modelKey) ||
    typeof result.label !== 'string' ||
    !result.label ||
    ('privateAssets' in project && project.privateAssets
      ? result.playUrl !== null
      : !/^https:\/\/bench-[a-z0-9-]+\.r7orbit\.io\/$/.test(result.playUrl ?? '')) ||
    !/^\/benchmark-images\/[a-f0-9]{16}\.webp$/.test(result.screenshot) ||
    !isScore(result.score)
  )
    throw Error('Invalid benchmark result for ' + result.project);
}
export const resultFor = (model: Model, id: string) =>
  results.find((r) => r.modelKey === model.modelKey && r.project === id);

// The first approved result creates a model. No separate model registry.
export const models: Model[] = [...new Map(results.map((r) => [r.modelKey, r])).values()];
export const scores = (model: Model) => projects.map((p) => resultFor(model, p.id)?.score ?? null);
export const url = (model?: Model, project?: (typeof projects)[number]) =>
  '/benchmarks/' + (model ? model.modelKey + '/' : project ? 'projects/' : '') + (project ? project.id + '/' : '');
