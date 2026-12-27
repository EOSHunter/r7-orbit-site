import { digest, type RelayEnv } from '../../src/lib/relay-signups';
import site from '../../src/data/site.json';

// Remains available even once signups have closed. Link scanners never unsubscribe through GET.
function page(title: string, detail: string, status: number, confirm = false) {
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    ' · R7 Orbit</title>' +
    '<style>body{margin:10vh auto;max-width:36rem;padding:24px;font:18px/1.5 system-ui;background:#f6f1df;color:#151a1b}header{font:bold 16px monospace;padding-bottom:18px;border-bottom:2px solid}button{background:#151a1b;color:white;padding:12px 20px;font:inherit;border:none;cursor:pointer}</style></head>' +
    '<body><header>R7 ORBIT &nbsp; / &nbsp; RELAY</header><main><h1>' +
    title +
    '</h1><p>' +
    detail +
    '</p>' +
    (confirm
      ? '<form method="post"><button name="List-Unsubscribe" value="One-Click">Unsubscribe</button></form>'
      : '') +
    '</main></body></html>';
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Security-Policy':
        "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    },
  });
}
export async function onRequest({ request, env }: { request: Request; env: RelayEnv }) {
  const url = new URL(request.url),
    token = url.searchParams.get('token') ?? '';
  const invalid = () => page('Invalid link', 'Open the unsubscribe link in the email.', 400);
  if (url.origin !== new URL(site.url).origin || !/^[0-9a-f]{64}$/.test(token)) return invalid();
  if (request.method === 'GET')
    return page(
      'Unsubscribe from Relay',
      'This removes your Relay signup. Your weekly Orbit newsletter settings stay the same.',
      200,
      true,
    );
  if (request.method !== 'POST' || Number(request.headers.get('Content-Length')) > 4096) return invalid();
  const fields = await request.formData().catch(() => null);
  if (fields?.get('List-Unsubscribe') !== 'One-Click') return invalid();
  try {
    const result = await env.WAITLIST_DB?.prepare(
      'DELETE FROM relay_signups WHERE email=(SELECT email FROM relay_outbox WHERE unsubscribe_hash=?)',
    )
      .bind(await digest(token))
      .run();
    if (!result?.success) throw Error('Unavailable');
    return page('Unsubscribed', 'You’re off the Relay launch list.', 200);
  } catch {
    return page('Please try again', 'We couldn’t process your request right now.', 503);
  }
}
