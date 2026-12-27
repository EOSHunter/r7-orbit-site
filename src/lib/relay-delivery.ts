import { relayResend } from './relay-resend';
import { digest, type RelayDatabase, type RelayEnv } from './relay-signups';

type Campaign = { subject: string; body: string; revision: number };
type Progress = { pending: number; accepted: number; problem: string | null; next_attempt: number };
export async function progress(db: RelayDatabase) {
  return db
    .prepare(
      'SELECT next_attempt,problem,(SELECT COUNT(*) FROM relay_outbox WHERE accepted_at IS NULL) AS pending,(SELECT COALESCE(SUM(recipients),0) FROM relay_receipts) AS accepted FROM relay_dispatch WHERE id=1',
    )
    .first<Progress>();
}

// A scheduled invocation can only advance an existing, explicitly authorized launch.
// It never accepts content or addresses. An ambiguous response permanently locks this run.
export async function deliverRelay(env: RelayEnv, fetcher?: typeof fetch, manual = false) {
  const db = env.WAITLIST_DB;
  if (!db) throw Error('Missing database');
  const client = relayResend(env, fetcher);
  const batch = crypto.randomUUID();
  const condition = manual ? '' : " AND problem IS NOT 'rejected' AND next_attempt<=unixepoch()";
  const mail = await db
    .prepare(
      "UPDATE relay_mail SET provider_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=1 AND status='sending' AND provider_id IS NULL AND EXISTS(SELECT 1 FROM relay_dispatch WHERE id=1 AND scope=?" +
        condition +
        ') RETURNING revision,subject,body',
    )
    .bind(batch, client.scope)
    .first<Campaign>();
  if (!mail) return;
  async function finish(status: 'sending' | 'queued' | 'unknown', problem: string | null, delay = 0, limit = 100) {
    await db!
      .prepare('UPDATE relay_dispatch SET problem=?, next_attempt=unixepoch()+?, batch_limit=? WHERE id=1')
      .bind(problem, delay, limit)
      .run();
    await db!
      .prepare('UPDATE relay_mail SET status=?,provider_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=1 AND provider_id=?')
      .bind(status, status === 'unknown' ? batch : null, batch)
      .run();
  }
  let attempted = false;
  try {
    const capacity = await db
      .prepare(
        "WITH usage(day,used) AS (SELECT day,used FROM relay_confirm_budget UNION ALL SELECT date(accepted_at,'unixepoch'),recipients FROM relay_receipts) " +
          "SELECT min((SELECT batch_limit FROM relay_dispatch WHERE id=1),100-coalesce(sum(CASE WHEN day=date('now') THEN used ELSE 0 END),0),3000-coalesce(sum(used),0)) AS available FROM usage WHERE day>=date('now','start of month')",
      )
      .first<{ available: number }>();
    if (!capacity) throw Error('Cannot check quota');
    const remaining = await progress(db);
    if (!remaining?.pending) return finish('queued', null);
    if (capacity.available <= 0) return finish('sending', 'quota', 3600);
    const rows = await db
      .prepare('SELECT email FROM relay_outbox WHERE accepted_at IS NULL ORDER BY email LIMIT ?')
      .bind(capacity.available)
      .all<{ email: string }>();
    if (!rows.success) throw Error('Unavailable outbox');
    if (!rows.results.length) return finish('queued', null);
    const envelopes = rows.results.map(({ email }) => ({
      email,
      token: crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', ''),
    }));
    const values = await Promise.all(envelopes.map(async (e) => ({ email: e.email, hash: await digest(e.token) })));
    // A withdrawal cascades into this table. If the batch changed, prepare it again on the next run.
    const reserved = await db
      .prepare(
        "WITH tokens AS (SELECT json_extract(value,'$.email') email,json_extract(value,'$.hash') hash FROM json_each(?)) " +
          'UPDATE relay_outbox SET batch_id=?,unsubscribe_hash=(SELECT hash FROM tokens WHERE tokens.email=relay_outbox.email) WHERE accepted_at IS NULL AND email IN (SELECT email FROM tokens)',
      )
      .bind(JSON.stringify(values), batch)
      .run();
    if (!reserved.success || reserved.meta?.changes !== values.length) return finish('sending', 'changed');
    attempted = true;
    const result = await client.launch(mail.subject, mail.body, envelopes, batch);
    if (result.kind === 'limited') {
      const available = result.used === null ? Math.floor(values.length / 2) : 100 - result.used;
      return finish('sending', 'quota', available > 0 ? 300 : 3600, available > 0 ? Math.min(100, available) : 100);
    }
    if (result.kind === 'rejected') return finish('sending', 'rejected');
    await db
      .prepare('INSERT INTO relay_receipts(batch_id,recipients,provider_ids) VALUES(?,?,?)')
      .bind(batch, result.ids.length, JSON.stringify(result.ids))
      .run();
    await db.prepare('UPDATE relay_outbox SET accepted_at=unixepoch() WHERE batch_id=?').bind(batch).run();
    const state = await progress(db);
    return state?.pending ? finish('sending', 'quota', 300) : finish('queued', null);
  } catch {
    if (attempted) return finish('unknown', 'unknown');
    return finish('sending', 'rejected');
  }
}
