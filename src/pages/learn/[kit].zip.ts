// The design lessons' starter kit (components/article/PromptBuilder.astro). A file of its own: printed in the page as a data: address
// it was 13 of the 31 kB each lesson sent. It is made only while a published lesson offers it, so a draft cannot publish it.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/content-queries';
import { STARTER_KIT, starterArchive } from '../../lib/design-starter';

export const getStaticPaths = (async () => {
  const lessons = await getPosts('learn');
  return lessons.some((post) => post.entry.body?.includes('<PromptBuilder')) ? [{ params: { kit: STARTER_KIT } }] : [];
}) satisfies GetStaticPaths;

export const GET: APIRoute = () => new Response(new Uint8Array(starterArchive()), { headers: { 'Content-Type': 'application/zip' } });
