// Shared by the project and repo pages: their data types and the local-image check. Cards come from src/lib/post-cards.ts.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ProjectStatus } from '../lib/cards';
import type { SitePost } from '../lib/content-queries';
import type { PlayFields } from '../lib/play';

/** `src` when it is a local file that exists in public/, else undefined (the page then shows the plate placeholder). */
export function localImage(src: string | undefined): string | undefined {
  if (!src || !src.startsWith('/') || src.startsWith('//')) return undefined;
  return existsSync(join(process.cwd(), 'public', src)) ? src : undefined;
}

// content.config.ts builds every schema through one helper typed with a loose shape, so the generated entry types only
// know the common fields. These mirror the project and repo schemas there; keep them in step.
type Common = SitePost['data'];

export type ProjectData = Common & PlayFields & {
  status: ProjectStatus;
  shareCover?: boolean;
  shareImage?: string;
  shareImageAlt?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repo?: string;
  started?: Date;
  shipped?: Date;
  role?: string;
  trailer?: { src: string; poster: string; captions: string; note: string };
  gallery: { src: string; alt: string; caption?: string }[];
  timeline: { date: Date; text: string }[];
};

export type RepoData = Common & {
  repo: string;
  homepage?: string;
  readme: 'github' | 'local';
  install?: string;
  relatedProject?: string;
};
