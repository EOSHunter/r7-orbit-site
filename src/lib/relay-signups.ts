import { contactLimit, relayResend, type RelayMailEnv } from './relay-resend';
import { normaliseEmail } from './waitlist';
import type { D1Database, D1PreparedStatement } from './waitlist-api';

export interface RelayStatement extends D1PreparedStatement {
  bind(...params: unknown[]): RelayStatement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ success: boolean; results: T[] }>;
}
export interface RelayDatabase extends D1Database {
  prepare(sql: string): RelayStatement;
}
export interface RelayEnv extends RelayMailEnv {
  WAITLIST_DB?: RelayDatabase;
  TURNSTILE_SECRET_KEY?: string;
}

const open = "(SELECT status FROM relay_mail WHERE id=1) IN ('draft','review')";
const lifetime = 86400;

export async function digest(value: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, '0')).join('');
}
export async function confirmedSignups(db: RelayDatabase) {
  const page = await db
    .prepare(
      'SELECT email, confirmed_at FROM relay_signups WHERE confirmed_at IS NOT NULL ORDER BY confirmed_at DESC, email',
    )
    .all<{ email: string; confirmed_at: number }>();
  if (!page.success || page.results.length > contactLimit) throw Error('Invalid list');
  return page.results.map(({ email, confirmed_at }) => {
    if (!email || normaliseEmail(email) !== email) throw Error('Invalid signup');
    return { email, joined: new Date(confirmed_at * 1000).toISOString() };
  });
}

export async function changeRelaySignup(env: RelayEnv, email: string, remove: boolean, fetcher?: typeof fetch) {
  const db = env.WAITLIST_DB;
  if (!db || !email || normaliseEmail(email) !== email) throw Error('Invalid signup');
  if (remove) {
    const result = await db.prepare('DELETE FROM relay_signups WHERE email=?').bind(email).run();
    if (!result.success) throw Error('Could not remove signup');
    return true;
  }
  const client = relayResend(env, fetcher);
  const token = crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
  const hash = await digest(token);
  await db
    .prepare('DELETE FROM relay_signups WHERE confirmed_at IS NULL AND requested_at<=unixepoch()-?')
    .bind(lifetime)
    .run();
  // An outstanding request reserves a place for one day. Duplicate submissions neither resend
  // nor invalidate a working confirmation link.
  const insert = await db
    .prepare(
      'INSERT OR IGNORE INTO relay_signups(email,requested_at,token_hash) SELECT ?,unixepoch(),? WHERE ' +
        open +
        ' AND (SELECT COUNT(*) FROM relay_signups) < ?',
    )
    .bind(email, hash, contactLimit)
    .run();
  if (!insert.success) throw Error('Signup unavailable');
  if (!insert.meta?.changes) {
    if (await db.prepare('SELECT 1 FROM relay_signups WHERE email=?').bind(email).first()) return true;
    if (!(await db.prepare('SELECT 1 WHERE ' + open).first())) return false;
    throw Error('Signup capacity reached');
  }
  try {
    // Bound confirmation requests independently of the launch email.
    const budget = await db
      .prepare(
        "INSERT INTO relay_confirm_budget(day,used) SELECT date('now'),1 WHERE (SELECT COALESCE(SUM(used),0) FROM relay_confirm_budget WHERE day>=date('now','start of month'))<3000 ON CONFLICT(day) DO UPDATE SET used=used+1 WHERE used<100",
      )
      .run();
    if (!budget.success || budget.meta?.changes !== 1) throw Error('Confirmation quota reached');
    await client.confirmation(email, token, hash);
    return true;
  } catch (error) {
    await db.prepare('DELETE FROM relay_signups WHERE token_hash=?').bind(hash).run();
    throw error;
  }
}

export async function confirmRelaySignup(env: RelayEnv, token: string) {
  const db = env.WAITLIST_DB;
  if (!db || !/^[a-f0-9]{64}$/.test(token)) return false;
  const saved = await db
    .prepare(
      'UPDATE relay_signups SET confirmed_at=unixepoch(), token_hash=NULL WHERE token_hash=? AND confirmed_at IS NULL AND requested_at>unixepoch()-? AND ' +
        open,
    )
    .bind(await digest(token), lifetime)
    .run();
  if (!saved.success) throw Error('Confirmation unavailable');
  return saved.meta?.changes === 1;
}

export async function audience(db: RelayDatabase, scope: string) {
  const addresses = (await confirmedSignups(db)).map((s) => s.email).sort();
  return { signature: await digest(JSON.stringify([scope, addresses])), count: addresses.length };
}
