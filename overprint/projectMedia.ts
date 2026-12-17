import { localImage as publicImage } from '../src/components/detailCards';
import { proofs } from './covers';

// Only the selected Studio imports live outside public/. Galleries and share images
// still go through the normal file check.
const posters = new Set(proofs.filter(p => p.path.startsWith('/projects/')).map(p => p.image.src));
export function localImage(src: string | undefined) {
  return src && posters.has(src) ? src : publicImage(src);
}
export type { ProjectData, RepoData } from '../src/components/detailCards';
