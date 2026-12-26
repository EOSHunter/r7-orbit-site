import { deliverRelay, progress } from './relay-delivery';
import { relayResend, deliveryConfigured } from './relay-resend';
import { requireRelayOwner, respond } from './relay-admin';
import { confirmedSignups, audience, type RelayDatabase, type RelayEnv } from './relay-signups';
type Status = 'draft' | 'review' | 'sending' | 'queued' | 'unknown';
type RecordRow = {
  revision: number;
  subject: string;
  body: string;
  status: Status;
  audience: string;
  recipients: number;
};
const editable = (status: Status) => status === 'draft' || status === 'review';
const conflict = () => respond(409, { issue: 'changed' });
const unavailable = () => respond(503, { issue: 'provider' });

async function current(db: RelayDatabase) {
  const row = await db
    .prepare('SELECT revision, subject, body, status, audience, recipients FROM relay_mail WHERE id=1')
    .first<RecordRow>();
  if (!row) throw Error('Missing launch row');
  return row;
}
function browserCopy({ revision, subject, body, status, recipients }: RecordRow) {
  return { revision, subject, body, status, recipients };
}
interface AdminContext {
  request: Request;
  env: RelayEnv;
  siteUrl: string;
  enabled: boolean;
  fetcher?: typeof fetch;
}

export async function relayAdmin({ request, env, siteUrl, enabled, fetcher }: AdminContext) {
  const denied = await requireRelayOwner(request, siteUrl, fetcher);
  if (denied) return denied;
  const db = env.WAITLIST_DB;
  if (!db) return respond(503, { issue: 'storage' });
  try {
    const mail = await current(db);
    const action = new URL(request.url).searchParams.get('action') ?? 'list';
    if (action === 'list') {
      const signups = await confirmedSignups(db);
      const configured = deliveryConfigured(env);
      return respond(200, {
        mail: browserCopy(mail),
        enabled: enabled && configured && editable(mail.status),
        signups,
        configured,
        progress: await progress(db),
      });
    }
    if (
      action === 'resume' &&
      mail.status === 'sending' &&
      request.headers.get('Content-Type') === 'application/json'
    ) {
      const input = await request.json().catch(() => null);
      if (input?.revision !== mail.revision || input.confirm !== true) return conflict();
      await deliverRelay(env, fetcher, true);
      return respond(200, { mail: browserCopy(await current(db)), progress: await progress(db) });
    }
    if (!['save', 'review', 'send'].includes(action) || request.headers.get('Content-Type') !== 'application/json')
      return respond(400);
    if (!editable(mail.status)) return conflict();
    const data = await request.json().catch(() => null);
    if (!data || data.revision !== mail.revision) return conflict();
    if (action !== 'send') {
      const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
      const body = typeof data.body === 'string' ? data.body.trim() : '';
      if (
        (!subject && !body) ||
        /[\r\n]/.test(subject) ||
        subject.length > 150 ||
        subject.includes('{{') ||
        body.length > 30000 ||
        (action === 'review' && (!subject || !body))
      )
        return respond(400, { issue: 'content' });
      let recipients = 0,
        signature = '';
      if (action === 'review') {
        try {
          const result = await audience(db, relayResend(env, fetcher).scope);
          if (!result.count) return respond(409, { issue: 'empty' });
          recipients = result.count;
          signature = result.signature;
        } catch {
          return unavailable();
        }
      }
      const status = action === 'save' ? 'draft' : 'review';
      const update = await db
        .prepare(
          "UPDATE relay_mail SET status=?, subject=?, body=?, recipients=?, audience=?, revision=revision+1, updated_at=CURRENT_TIMESTAMP WHERE id=1 AND revision=? AND status IN ('draft','review')",
        )
        .bind(status, subject, body, recipients, signature, mail.revision)
        .run();
      if (!update.success || update.meta?.changes !== 1) return conflict();
      return respond(200, { mail: { revision: mail.revision + 1, status, subject, body, recipients } });
    }
    if (mail.status !== 'review' || data.confirm !== true || !mail.recipients || mail.recipients !== data.recipients)
      return conflict();
    let client;
    try {
      client = relayResend(env, fetcher);
      const result = await audience(db, client.scope);
      if (mail.audience !== result.signature || mail.recipients !== result.count)
        return respond(409, { issue: 'audience' });
    } catch {
      return unavailable();
    }
    // Close registration before copying the approved set. The scheduler cannot start it.
    const locked = await db
      .prepare(
        "UPDATE relay_mail SET status='sending',provider_id='preparing',updated_at=CURRENT_TIMESTAMP WHERE id=1 AND revision=? AND status='review'",
      )
      .bind(mail.revision)
      .run();
    if (!locked.success || locked.meta?.changes !== 1) return conflict();
    if ((await audience(db, client.scope)).signature !== mail.audience) {
      await db
        .prepare("UPDATE relay_mail SET status='review',provider_id=NULL WHERE id=1 AND provider_id='preparing'")
        .run();
      return respond(409, { issue: 'audience' });
    }
    await db
      .prepare('INSERT INTO relay_outbox(email) SELECT email FROM relay_signups WHERE confirmed_at IS NOT NULL')
      .run();
    await db.prepare('INSERT INTO relay_dispatch(id,scope) VALUES(1,?)').bind(client.scope).run();
    await db
      .prepare("UPDATE relay_mail SET provider_id=NULL,revision=revision+1 WHERE id=1 AND provider_id='preparing'")
      .run();
    await deliverRelay(env, fetcher);
    return respond(200, { mail: browserCopy(await current(db)), progress: await progress(db) });
  } catch {
    return respond(503, { issue: 'storage' });
  }
}
