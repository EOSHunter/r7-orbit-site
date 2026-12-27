// Called only by Pages Functions. Never use a default audience or an address supplied by the editor.
import { normaliseEmail } from './waitlist';

export interface RelayMailEnv {
  RELAY_RESEND_API_KEY?: string;
  RELAY_RESUME_TOKEN?: string;
  RELAY_FROM_EMAIL?: string;
}
export const contactLimit = 1000;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
const validId = (id: unknown): id is string => typeof id === 'string' && uuid.test(id);
const escapeHtml = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('{', '&#123;')
    .replaceAll('}', '&#125;');

// Plain text only. Keep the download URL clickable without allowing form input to become HTML or template variables.
export function relayEmailBody(body: string) {
  return escapeHtml(body)
    .replace(/https:\/\/[a-z0-9][^\s<>"']*/gi, (match) => {
      const url = match.replace(/[.,!?)}\]]+$/, '');
      return '<a style="color:#153abe" href="' + url + '">' + url + '</a>' + match.slice(url.length);
    })
    .replace(/\r?\n/g, '<br>');
}
function template(content: string, footer: string) {
  return (
    '<div style="background:#f6f1df;color:#151a1b;padding:28px;font:17px/1.55 Arial,sans-serif;max-width:600px;margin:auto">' +
    '<div style="border-bottom:2px solid #151a1b;padding-bottom:14px;font:bold 15px monospace"><span style="color:#e04624">●</span> R7 ORBIT &nbsp; / &nbsp; RELAY</div>' +
    '<div style="padding:24px 0">' +
    content +
    '</div><div style="border-top:1px solid #858575;padding-top:16px;font-size:14px">' +
    footer +
    '</div></div>'
  );
}
function accepted(r: Response) {
  if (!r.ok) throw Error('Resend request failed');
  return r;
}
export function deliveryConfigured(env: RelayMailEnv) {
  const email = normaliseEmail(env.RELAY_FROM_EMAIL);
  return !!env.RELAY_RESEND_API_KEY?.trim() && email === 'relay@mail.r7orbit.io';
}
export interface Envelope {
  email: string;
  token: string;
}
export function relayResend(env: RelayMailEnv, fetcher: typeof fetch = fetch) {
  if (!deliveryConfigured(env)) throw Error('Missing restricted Relay sender');
  const from = 'R7 Orbit <relay@mail.r7orbit.io>';
  // A sending-only key. No team, contact, audience, broadcast or domain management.
  const api = (path: 'emails' | 'emails/batch', data: object, key: string) =>
    fetcher('https://api.resend.com/' + path, {
      method: 'POST',
      signal: AbortSignal.timeout(15000),
      redirect: 'manual',
      cache: 'no-store',
      headers: {
        Authorization: 'Bearer ' + env.RELAY_RESEND_API_KEY!.trim(),
        'Content-Type': 'application/json',
        'User-Agent': 'r7-orbit-relay/1.0',
        'Idempotency-Key': key,
      },
      body: JSON.stringify(data),
    });
  return {
    scope: from,
    async confirmation(email: string, token: string, hash: string) {
      const href = 'https://r7orbit.io/api/relay-confirm#' + token;
      const content =
        '<h1 style="font-size:26px">Confirm your Relay signup</h1><p>Confirm your address to get one email when Relay launches. This link expires in 24 hours.</p><p><a style="display:inline-block;padding:12px 18px;background:#151a1b;color:white" href="' +
        href +
        '">Review signup →</a></p>';
      const sent = await accepted(
        await api(
          'emails',
          {
            from,
            to: [email],
            subject: 'Confirm your Relay signup',
            html: template(content, 'If you didn’t request this, ignore this email. You won’t be subscribed.'),
            text:
              'Confirm your address for one email when Relay launches. Open this link within 24 hours and select Confirm signup.\n\n' +
              href +
              '\n\nIf you didn’t request this, ignore this email.',
          },
          'relay-confirm/' + hash,
        ),
      ).json();
      if (!validId(sent.id)) throw Error('Unconfirmed request');
    },
    async launch(subject: string, body: string, envelopes: Envelope[], batchId: string) {
      if (!envelopes.length || envelopes.length > 100) throw Error('Invalid batch size');
      const payload = envelopes.map(({ email, token }) => {
        const link = 'https://r7orbit.io/api/relay-unsubscribe?token=' + token;
        return {
          from,
          to: [email],
          subject,
          html: template(
            relayEmailBody(body),
            'You signed up for the Relay launch at r7orbit.io. <a href="' + link + '">Unsubscribe</a>',
          ),
          text: body + '\n\nYou signed up for the Relay launch at r7orbit.io.\nUnsubscribe: ' + link,
          headers: { 'List-Unsubscribe': '<' + link + '>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
        };
      });
      const r = await api('emails/batch', payload, 'relay-launch/' + batchId);
      if (r.status === 429) {
        const usage = r.headers.get('x-resend-daily-quota');
        return { kind: 'limited' as const, used: usage && /^\d+$/.test(usage) ? Number(usage) : null };
      }
      if ([400, 401, 403, 404, 422].includes(r.status)) return { kind: 'rejected' as const };
      const result = await accepted(r).json();
      if (!Array.isArray(result.data) || result.data.length !== payload.length) throw Error('Uncertain batch response');
      const ids: string[] = result.data.map((item: { id: string }) => item.id);
      if (!ids.every(validId) || new Set(ids).size !== ids.length) throw Error('Invalid receipts');
      return { kind: 'accepted' as const, ids };
    },
  };
}
