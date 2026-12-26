import { onRequest as unsubscribe } from '../../functions/api/relay-unsubscribe';
import { onRequest as resume } from '../../functions/api/relay-resume';
import { deliverRelay } from './relay-delivery';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { relayAdmin } from './relay-mail';
import { changeRelaySignup, confirmRelaySignup, type RelayDatabase } from './relay-signups';
import { relayConfirmation } from '../../functions/api/relay-confirm';
import { signupCsv } from '../admin/relay-list';

const sqlite = await import('node:sqlite').catch(() => undefined);
const siteUrl = 'https://r7orbit.io';
const api = siteUrl + '/api/relay-signups';
function form(method = 'POST', origin = siteUrl, auth = 'Bearer sample', url = api) {
  return new Request(url, { method, headers: { Origin: origin, Authorization: auth } });
}
const verified = (id = 30049263) =>
  vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    expect(String(url)).toBe('https://api.github.com/user');
    expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer sample');
    expect(init?.redirect).toBe('manual');
    return Response.json({ id });
  });

describe('private Relay signups', () => {
  it('blocks invalid callers before any identity or database lookup', async () => {
    const fetcher = verified(),
      prepare = vi.fn();
    for (const [request, status] of [
      [form('GET'), 405],
      [form('POST', 'https://other.example'), 403],
      [form('POST', siteUrl, ''), 401],
      [form('POST', siteUrl, 'Bearer sample', 'https://test.invalid/api/relay-signups'), 403],
    ] as const) {
      const r = await relayAdmin({ request, env: { WAITLIST_DB: { prepare } }, fetcher, siteUrl, enabled: true });
      expect(r.status).toBe(status);
      expect(r.headers.get('cache-control')).toContain('no-store');
      expect(r.headers.has('access-control-allow-origin')).toBe(false);
    }
    expect(prepare).not.toHaveBeenCalled();
    expect(fetcher).not.toHaveBeenCalled();
  });
  it('rejects non-owners, expired tokens and unavailable identity checks without returning addresses', async () => {
    const prepare = vi.fn();
    const call = (fetcher: typeof fetch) =>
      relayAdmin({ request: form(), env: { WAITLIST_DB: { prepare } }, fetcher, siteUrl, enabled: true });
    expect((await call(verified(123))).status).toBe(403);
    expect((await call(async () => new Response(null, { status: 401 }))).status).toBe(401);
    expect(
      (
        await call(async () => {
          throw Error('network');
        })
      ).status,
    ).toBe(503);
    expect(prepare).not.toHaveBeenCalled();
  });
  it('does not misrepresent missing storage as an empty list', async () => {
    const response = await relayAdmin({ request: form(), env: {}, fetcher: verified(), siteUrl, enabled: false });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ issue: 'storage' });
  });
  it('keeps spreadsheet formulas inert', () => {
    const rows = ['+alias@example.org', '-alias@example.org'].map((email) => ({
      email,
      joined: '2026-12-15T10:00:00Z',
    }));
    expect(signupCsv(rows)).toContain('"\'+alias@example.org"');
    expect(signupCsv(rows)).toContain('"\'-alias@example.org"');
  });
});

const uuid = (n: number) => '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
const message = { subject: 'Test subject', body: 'First line.\n\nSecond line.', revision: 0 };
const confirm = { revision: 1, confirm: true, recipients: 2 };

function fixture() {
  const db = new sqlite!.DatabaseSync(':memory:');
  db.exec(readFileSync('migrations/0008_relay_mail.sql', 'utf8'));
  db.exec(readFileSync('migrations/0009_relay_delivery.sql', 'utf8'));
  db.exec('PRAGMA foreign_keys=ON');
  const database: RelayDatabase = {
    prepare(sql: string) {
      const statement = db.prepare(sql);
      let args: unknown[] = [];
      const prepared = {
        async first<T>() {
          return (statement.get(...(args as never[])) ?? null) as T | null;
        },
        bind(...params: unknown[]) {
          args = params;
          return prepared;
        },
        async all<T>() {
          return { success: true, results: statement.all(...(args as never[])) as T[] };
        },
        async run() {
          const r = statement.run(...(args as never[]));
          return { success: true, meta: { changes: Number(r.changes) } };
        },
      };
      return prepared;
    },
  };
  const env = {
    WAITLIST_DB: database,
    RELAY_RESEND_API_KEY: 'private-sample',
    RELAY_FROM_EMAIL: 'relay@mail.r7orbit.io',
  };
  const state = {
    owner: true,
    contactCode: 200,
    send: 200,
  };
  for (const email of ['alex@example.org', 'sam@example.org'])
    db.prepare('INSERT INTO relay_signups(email,requested_at,confirmed_at) VALUES(?,unixepoch(),unixepoch())').run(
      email,
    );
  type Item = { to: string[]; from: string; subject: string; html: string; headers: Record<string, string> };
  const sent: Item[][] = [],
    confirmations: { to: string[]; text: string }[] = [];
  const fetcher = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url === 'https://api.github.com/user') return verified(state.owner ? 30049263 : 42)(input, init);
    const headers = new Headers(init?.headers);
    expect(headers.get('Authorization')).toBe('Bearer private-sample');
    expect(init?.redirect).toBe('manual');
    const uri = new URL(url);
    expect(uri.origin).toBe('https://api.resend.com');
    const path = uri.pathname;
    const data = init?.body ? JSON.parse(String(init.body)) : undefined;
    if (path === '/emails' && init?.method === 'POST') {
      expect(headers.get('Idempotency-Key')).toMatch(/^relay-confirm\/[0-9a-f]{64}$/);
      confirmations.push(data);
      return Response.json({ id: uuid(8) }, { status: state.contactCode });
    }
    if (path === '/emails/batch' && init?.method === 'POST') {
      expect(headers.get('Idempotency-Key')).toMatch(/^relay-launch\//);
      sent.push(data);
      if (!state.send) throw Error('timeout');
      return Response.json(
        state.send === 202 ? {} : { data: data.map((_: unknown, i: number) => ({ id: uuid(i + 1) })) },
        { status: state.send },
      );
    }
    throw Error('No other Resend permissions');
  });
  const call = (action = 'list', payload: object = {}) =>
    relayAdmin({
      request: new Request(api + '?action=' + action, {
        method: 'POST',
        headers: { Origin: siteUrl, Authorization: 'Bearer sample', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }),
      env,
      siteUrl,
      enabled: true,
      fetcher,
    });
  const change = (email: string, remove = false) => changeRelaySignup(env, email, remove, fetcher);
  const token = () => confirmations.at(-1)!.text.match(/#([0-9a-f]{64})/)![1];
  const linked = (method: string, origin = siteUrl, enabled = true) =>
    relayConfirmation(
      new Request(siteUrl + '/api/relay-confirm', {
        method,
        headers: { Origin: origin },
        body: method === 'POST' ? new URLSearchParams({ token: token() }) : undefined,
      }),
      env,
      enabled,
    );
  return {
    db,
    call,
    change,
    state,
    linked,
    token,
    env,
    sent,
    confirmations,
    fetcher,
    close: () => db.close(),
  };
}

describe.skipIf(!sqlite)('Cloudflare Relay signups and Resend', () => {
  it('uses single-use confirmation by explicit POST, keeps pending addresses out of admin and prevents double signup', async ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.close);
    await f.change('new@example.org');
    await f.change('new@example.org');
    expect(f.confirmations).toHaveLength(1);
    expect(f.confirmations[0].to).toEqual(['new@example.org']);
    expect(f.sent).toHaveLength(0);
    expect((await f.linked('GET')).status).toBe(200);
    expect((await f.linked('POST', 'https://evil.example')).status).toBe(403);
    expect((await f.linked('POST', siteUrl, false)).status).toBe(404);
    expect(JSON.stringify(f.db.prepare('SELECT * FROM relay_signups').all())).not.toContain(f.token());
    const before = await (await f.call()).json();
    expect(before.signups).toHaveLength(2);
    expect((await f.linked('POST')).status).toBe(200);
    expect((await f.linked('POST')).status).toBe(410);
    await f.change('new@example.org');
    expect(f.confirmations).toHaveLength(1);
    expect((await (await f.call()).json()).signups).toHaveLength(3);
    expect((await (await f.call('review', message)).json()).mail.recipients).toBe(3);
  });
  it('rejects expired, removed and invalid requests without any Resend contact calls', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    await f.change('new@example.org');
    const token = f.token();
    f.db.exec('UPDATE relay_signups SET requested_at=unixepoch()-86400 WHERE confirmed_at IS NULL');
    expect(await confirmRelaySignup(f.env, token)).toBe(false);
    await f.change('new@example.org');
    await f.change('new@example.org', true);
    expect((await f.linked('POST')).status).toBe(410);
    expect(await confirmRelaySignup(f.env, 'invalid')).toBe(false);
    expect(f.sent).toHaveLength(0);
  });
  it('enforces the free confirmation budgets and allows a retry after delivery failure', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.state.contactCode = 429;
    await expect(f.change('new@example.org')).rejects.toThrow();
    f.state.contactCode = 200;
    await f.change('new@example.org');
    f.db.exec('UPDATE relay_confirm_budget SET used=100');
    await expect(f.change('overflow@example.org')).rejects.toThrow('quota');
    expect(f.confirmations).toHaveLength(2);
    expect(f.db.prepare("SELECT email FROM relay_signups WHERE email='overflow@example.org'").get()).toBeUndefined();
    f.db.exec("UPDATE relay_confirm_budget SET day=date('now','start of month'),used=3000");
    await expect(f.change('monthly@example.org')).rejects.toThrow('quota');
  });
  it('reserves at most a thousand active or pending places', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.db.exec(
      "WITH RECURSIVE n(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM n WHERE x<998) INSERT INTO relay_signups(email,requested_at,confirmed_at) SELECT 'user'||x||'@example.org',unixepoch(),unixepoch() FROM n",
    );
    await expect(f.change('overflow@example.org')).rejects.toThrow('capacity');
    expect(f.fetcher).not.toHaveBeenCalled();
  });
  it('reads addresses from D1 when mail is offline, supports draft saves and blocks sending', async ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.env.RELAY_RESEND_API_KEY = '';
    const result = await (await f.call()).json();
    expect(result.signups.map((s: { email: string }) => s.email)).toEqual(['alex@example.org', 'sam@example.org']);
    expect(result.configured).toBe(false);
    expect(result.enabled).toBe(false);
    expect((await f.call('save', message)).status).toBe(200);
    expect((await (await f.call()).json()).mail.subject).toBe(message.subject);
    expect((await f.call('review', { ...message, revision: 1 })).status).toBe(503);
    expect(f.sent).toHaveLength(0);
    expect(f.fetcher.mock.calls.every(([url]) => url === 'https://api.github.com/user')).toBe(true);
  });
  it('guards every action and will not send from another domain', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.state.owner = false;
    for (const action of ['list', 'save', 'review', 'send', 'resume'])
      expect((await f.call(action, message)).status).toBe(403);
    f.state.owner = true;
    f.env.RELAY_FROM_EMAIL = 'other@example.org';
    expect((await f.call('review', message)).status).toBe(503);
    expect(f.sent).toHaveLength(0);
  });
  it('refuses stale drafts, missing consent, and audience swaps even if the count is unchanged', async ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.close);
    expect((await f.call('send', { ...confirm, revision: 0 })).status).toBe(409);
    for (const subject of ['a\nb', '{{{name}}}', ''])
      expect((await f.call('review', { ...message, subject })).status).toBe(400);
    expect((await f.call('review', message)).status).toBe(200);
    expect((await f.call('save', message)).status).toBe(409);
    expect((await f.call('send', { ...confirm, confirm: false })).status).toBe(409);
    expect((await f.call('send', { ...confirm, recipients: 3 })).status).toBe(409);
    f.db.exec("UPDATE relay_signups SET email='other@example.org' WHERE email='sam@example.org'");
    expect(await (await f.call('send', confirm)).json()).toEqual({ issue: 'audience' });
    expect(f.sent).toHaveLength(0);
  });
  it('keeps recipients separate, uses only the reviewed message and supports one-click opt-out', async ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.close);
    const body = 'Here is <script>test</script>\nhttps://r7orbit.io/relay/?a=1&b=2';
    expect((await (await f.call('review', { ...message, body })).json()).mail.recipients).toBe(2);
    expect(f.sent).toHaveLength(0);
    const sends = await Promise.all(
      [1, 2].map(() => f.call('send', { ...confirm, subject: 'replace', body: 'ignore', to: ['other@example.org'] })),
    );
    expect(sends.map((s) => s.status).sort()).toEqual([200, 409]);
    expect(f.sent).toHaveLength(1);
    const [first, second] = f.sent[0];
    expect(first).toMatchObject({
      subject: message.subject,
      to: ['alex@example.org'],
      from: 'R7 Orbit <relay@mail.r7orbit.io>',
    });
    expect(second.to).toEqual(['sam@example.org']);
    expect(first.html).not.toContain('<script>');
    expect(first.html).toContain('href="https://r7orbit.io/relay/?a=1&amp;b=2"');
    const link = first.headers['List-Unsubscribe'].slice(1, -1);
    expect(first.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    expect(first.html).toContain(link);
    expect(second.html).not.toContain(link);
    const optout = (method: string) =>
      unsubscribe({
        request: new Request(link, {
          method,
          body: method === 'POST' ? new URLSearchParams({ 'List-Unsubscribe': 'One-Click' }) : undefined,
        }),
        env: f.env,
      });
    expect((await optout('GET')).status).toBe(200);
    expect((await (await f.call()).json()).signups).toHaveLength(2);
    expect((await optout('POST')).status).toBe(200);
    expect((await optout('POST')).status).toBe(200);
    const result = await (await f.call()).json();
    expect(result.signups).toHaveLength(1);
    expect(result.progress.accepted).toBe(2);
    expect(result.mail.status).toBe('queued');
    expect(await f.change('another@example.org')).toBe(false);
    expect((await f.call('send', confirm)).status).toBe(409);
  });
  it('resumes only a previously approved launch and sends each daily batch once', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    expect(
      (await resume({ request: new Request(siteUrl + '/api/relay-resume', { method: 'POST' }), env: f.env })).status,
    ).toBe(403);
    await deliverRelay(f.env, f.fetcher);
    await f.call('review', message);
    await deliverRelay(f.env, f.fetcher);
    expect(f.sent).toHaveLength(0);
    f.db.exec("INSERT INTO relay_confirm_budget VALUES(date('now'),99)");
    const partial = await (await f.call('send', confirm)).json();
    expect(partial.progress).toMatchObject({ pending: 1, accepted: 1 });
    expect(f.sent[0][0].to).toEqual(['alex@example.org']);
    await deliverRelay(f.env, f.fetcher, true);
    expect(f.sent).toHaveLength(1);
    f.db.exec(
      "UPDATE relay_confirm_budget SET day=date('now','-1 day');UPDATE relay_receipts SET accepted_at=unixepoch()-86400;UPDATE relay_dispatch SET next_attempt=0;",
    );
    await Promise.all([1, 2].map(() => deliverRelay(f.env, f.fetcher)));
    expect(f.sent).toHaveLength(2);
    expect(f.sent[1][0].to).toEqual(['sam@example.org']);
    expect((await (await f.call()).json()).mail.status).toBe('queued');
  });
  it('retries a quota rejection and honors intervening withdrawals', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.state.send = 429;
    await f.call('review', message);
    const held = await (await f.call('send', confirm)).json();
    expect(held.progress).toMatchObject({ accepted: 0, pending: 2, problem: 'quota' });
    await f.change('alex@example.org', true);
    f.state.send = 200;
    const result = await (await f.call('resume', { revision: 2, confirm: true })).json();
    expect(result.mail.status).toBe('queued');
    expect(result.progress).toMatchObject({ accepted: 1, pending: 0 });
    expect(f.sent[1].map((x) => x.to)).toEqual([['sam@example.org']]);
  });
  it('holds a provider rejection for the owner to resolve', async ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.state.send = 403;
    await f.call('review', message);
    const held = await (await f.call('send', confirm)).json();
    expect(held.progress.problem).toBe('rejected');
    f.state.send = 200;
    await deliverRelay(f.env, f.fetcher);
    expect(f.sent).toHaveLength(1);
    expect((await (await f.call('resume', { revision: 2, confirm: true })).json()).mail.status).toBe('queued');
  });
  it.for([0, 202, 409, 502])('locks an uncertain result (%s)', async (code, { onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.close);
    f.state.send = code;
    await f.call('review', message);
    expect((await (await f.call('send', confirm)).json()).mail.status).toBe('unknown');
    expect((await f.call('send', confirm)).status).toBe(409);
    expect((await f.call('save', { ...message, revision: 2 })).status).toBe(409);
    await deliverRelay(f.env, f.fetcher, true);
    expect(f.sent).toHaveLength(1);
  });
});
