import site from '../../src/data/site.json';
import launch from '../../src/data/relay-launch.json';
import { confirmRelaySignup, type RelayEnv } from '../../src/lib/relay-signups';

// A link scanner can GET the page without signing anyone up. The one-time secret is
// carried in the URL fragment and sent to the site only on an explicit form submission.
function page(title: string, detail: string, status = 200, form = false) {
  const nonce = crypto.randomUUID();
  const controls = form
    ? '<form action="/api/relay-confirm" method="post"><input type="hidden" name="token"><button disabled>Confirm signup</button></form>' +
      '<noscript>Turn on JavaScript to confirm your address.</noscript><script nonce="' +
      nonce +
      '">const token=location.hash.slice(1); if(/^[a-f0-9]{64}$/.test(token)){document.querySelector("input").value=token;document.querySelector("button").disabled=false;}else{document.querySelector("p").textContent="Open the full link in your confirmation email."}</script>'
    : '';
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    ' · R7 Orbit</title>' +
    '<style nonce="' +
    nonce +
    '">body{margin:10vh auto;padding:24px;max-width:36rem;font:18px/1.5 system-ui;background:#f6f1df;color:#151a1b}header{font:bold 16px monospace;padding-bottom:18px;border-bottom:2px solid}h1{font-size:clamp(32px,6vw,50px);line-height:1.05}button{font:inherit;font-weight:bold;padding:12px 20px;color:white;background:#151a1b;border:none;cursor:pointer}button:disabled{opacity:.6}a{color:#153abe;display:inline-block;margin-top:26px}</style></head>' +
    '<body><header>R7 ORBIT &nbsp; / &nbsp; RELAY</header><main><h1>' +
    title +
    '</h1><p>' +
    detail +
    '</p>' +
    controls +
    '<a href="/relay/">Back to Relay</a></main></body></html>';
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Referrer-Policy': 'no-referrer',
      'Cache-Control': 'private, no-store',
      'Content-Security-Policy':
        "default-src 'none'; script-src 'nonce-" +
        nonce +
        "'; style-src 'nonce-" +
        nonce +
        "'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function relayConfirmation(request: Request, env: RelayEnv, enabled: boolean) {
  const origin = new URL(site.url).origin;
  if (!enabled || new URL(request.url).origin !== origin)
    return page('Signups are closed', 'Return to Relay for the latest news.', 404);
  if (request.method === 'GET')
    return page(
      'Confirm your Relay signup',
      'You’ll get one email when Relay launches. The weekly Orbit newsletter is separate.',
      200,
      true,
    );
  if (request.method !== 'POST') return page('Use the confirmation link', 'Open the link from your email.', 405);
  if (
    request.headers.get('Origin') !== origin ||
    !request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded') ||
    Number(request.headers.get('Content-Length')) > 256
  )
    return page('Invalid request', 'Open the link from your email.', 403);
  const payload = await request.text();
  const token = new URLSearchParams(payload).get('token') || '';
  try {
    if (payload.length <= 256 && (await confirmRelaySignup(env, token)))
      return page('You’re on the list', 'We’ll email you when Relay launches.');
    return page(
      'This link is no longer active',
      'It may have been used or expired. If you haven’t confirmed yet, sign up again on the Relay page.',
      410,
    );
  } catch {
    return page('Confirmation unavailable', 'Please reopen your email and try again later.', 503);
  }
}
export const onRequest = ({ request, env }: { request: Request; env: RelayEnv }) =>
  relayConfirmation(request, env, launch.enabled && !!site.waitlist.turnstileSiteKey.trim());
