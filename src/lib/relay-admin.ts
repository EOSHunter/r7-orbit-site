// Immutable GitHub user ID of EOSHunter, owner of EOSHunter/r7-orbit-site.
// Repository collaborators and other editors do not get access to this list.
const owner = 30049263;
export function respond(status: number, data: object = {}) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
      Vary: 'Authorization, Origin',
    },
  });
}

export async function requireRelayOwner(request: Request, siteUrl: string, fetcher: typeof fetch = fetch) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return respond(405);
  if (url.origin !== new URL(siteUrl).origin || request.headers.get('Origin') !== url.origin) return respond(403);
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer [^\s,]{1,512}$/.test(auth)) return respond(401);
  try {
    const identity = await fetcher('https://api.github.com/user', {
      headers: {
        Authorization: auth,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'r7-orbit-relay-admin',
      },
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!identity.ok) return respond(identity.status === 401 ? 401 : 503);
    const account = (await identity.json()) as { id?: number };
    if (account.id !== owner) return respond(403);
  } catch {
    return respond(503);
  }
  return null;
}
