import type { Agent } from './edition';

export const labels = { blog: 'Blog', news: 'News', repo: 'Repo', project: 'Project', learn: 'Guide', vlog: 'Video' };

/** What an agent's profile lists: the posts it made pictures for, or the ones it wrote. */
export function workOf(agent: Agent) {
  const images = agent.pictures.length > 0;
  return { images, posts: images ? agent.pictures : agent.posts, gallery: images || agent.slug === 'hubble' };
}
