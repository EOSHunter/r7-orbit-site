import { deliverRelay } from '../../src/lib/relay-delivery';
import type { RelayEnv } from '../../src/lib/relay-signups';
import site from '../../src/data/site.json';

export async function onRequest({ request, env }: { request: Request; env: RelayEnv }) {
  if (
    request.method !== 'POST' ||
    new URL(request.url).origin !== new URL(site.url).origin ||
    !env.RELAY_RESUME_TOKEN ||
    env.RELAY_RESUME_TOKEN.length < 40 ||
    request.headers.get('Authorization') !== 'Bearer ' + env.RELAY_RESUME_TOKEN
  )
    return new Response(null, { status: 403 });
  try {
    await deliverRelay(env);
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
