import { signedInToken } from './publish-gate';
import {
  ListError,
  requestMail,
  signupCsv,
  type Signup,
  type Action,
  type LaunchMessage,
  type Result,
} from './relay-list';

const el = (id: string) => document.getElementById(id)!;
const button = (id: string) => el(id) as HTMLButtonElement;
const search = el('search') as HTMLInputElement;
const modal = el('email') as HTMLDialogElement;
const subject = el('subject') as HTMLInputElement;
const body = el('body') as HTMLTextAreaElement;
let mail: LaunchMessage | undefined;
let progress: Result['progress'];
let busy = false;
let dirty = false;
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const pageSize = 25;
let rows: Signup[] = [];
let page = 0;
let request: AbortController | undefined;

function reset() {
  request?.abort();
  rows = [];
  page = 0;
  modal.close();
  subject.value = body.value = search.value = '';
  mail = undefined;
  progress = null;
  button('resume').hidden = true;
  dirty = false;
  setBusy(false);
  el('rows').replaceChildren();
  for (const id of [
    'count',
    'range',
    'status',
    'feedback',
    'notice',
    'review-subject',
    'review-body',
    'audience',
    'hint',
  ])
    el(id).textContent = '';
  for (const id of ['list', 'total', 'login', 'retry']) el(id).hidden = true;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = rows.filter((row) => row.email.includes(query));
  const from = page * pageSize;
  const visible = matches.slice(from, from + pageSize);
  el('rows').replaceChildren(
    ...visible.map((row) => {
      const tr = document.createElement('tr');
      tr.insertCell().textContent = row.email;
      tr.insertCell().textContent = date.format(new Date(row.joined));
      return tr;
    }),
  );
  el('status').textContent = !rows.length ? 'No signups yet.' : !matches.length ? 'No matching addresses.' : '';
  el('range').textContent = matches.length ? from + 1 + '–' + (from + visible.length) + ' of ' + matches.length : '';
  el('pages').hidden = matches.length <= pageSize;
  button('previous').disabled = !page;
  button('next').disabled = from + pageSize >= matches.length;
  button('export').disabled = !rows.length;
}

const messages: Record<string, string> = {
  login: 'Sign in to the content manager with GitHub, then choose Relay signups.',
  owner: 'Only the site owner can open this list.',
  storage: 'The Relay database is unavailable. Check the Cloudflare connection.',
  offline: 'Couldn’t reach the dashboard. Please try again.',
  provider: 'Check the Resend sending connection and the Cloudflare list. You can still save a draft.',
  changed: 'The launch email changed in another tab. Copy any new edits, then refresh the list.',
  content: 'Enter a subject and message to review.',
  audience: 'The Relay list changed. Review the email again to check the new count.',
  empty: 'Nobody has confirmed yet. You can save a draft for later.',
};
const errorCode = (error: unknown) => (error instanceof ListError ? error.message : 'offline');
const people = (n: number) => n.toLocaleString() + (n === 1 ? ' person' : ' people');
function setBusy(value: boolean) {
  busy = value;
  for (const id of ['close', 'save', 'review', 'edit', 'send', 'resume']) button(id).disabled = value;
  subject.readOnly = body.readOnly = value;
}
function showMessageState() {
  if (!mail) return;
  const done = ['queued', 'unknown', 'sending'].includes(mail.status);
  button('compose').hidden = done;
  button('compose').textContent = mail.subject || mail.body || dirty ? 'Continue draft' : 'Write email';
  button('resume').hidden = !(mail.status === 'sending' && progress?.problem);
  if (done) {
    el('notice').textContent =
      mail.status === 'queued'
        ? 'Resend accepted the launch email for ' +
          people(progress?.accepted ?? mail.recipients) +
          '. Check Resend for delivery reports.'
        : mail.status === 'sending' && progress
          ? progress.accepted +
            ' accepted · ' +
            progress.pending +
            ' remaining. ' +
            (progress.problem === 'rejected'
              ? 'Resend rejected this batch. Check the sender and key before resuming.'
              : progress.problem
                ? 'Delivery will continue automatically as capacity becomes available.'
                : 'Processing the current batch. Refresh to check progress.')
          : 'Delivery is unconfirmed. Check Resend before taking any action. Further sends are locked.';
    el('hint').textContent = 'Signups are closed for this launch.';
  }
}

async function refresh(exportList = false) {
  const filter = exportList ? search.value : '';
  const unsaved = dirty ? { subject: subject.value, body: body.value, revision: mail?.revision } : null;
  reset();
  if (unsaved) {
    subject.value = unsaved.subject;
    body.value = unsaved.body;
    dirty = true;
  }
  el('hint').textContent = 'Checking the latest signups…';
  const current = (request = new AbortController());
  try {
    const token = signedInToken();
    if (!token) throw new ListError('login');
    const result = await requestMail(token, current.signal, 'list');
    if (current.signal.aborted || token !== signedInToken()) return;
    mail = result.mail;
    progress = result.progress;
    rows = result.signups ?? [];
    subject.value = unsaved?.subject ?? mail.subject;
    body.value = unsaved?.body ?? mail.body;
    dirty = !!unsaved;
    el('list').hidden = false;
    el('total').hidden = el('addresses').hidden = !result.signups;
    el('retry').hidden = !!result.signups;
    button('export').hidden = !result.signups;
    el('hint').textContent = result.signups
      ? result.enabled
        ? 'Signups are open for one Relay launch email.'
        : 'Signups are closed. You can still review the list.'
      : messages.provider;
    if (result.configured === false)
      el('notice').textContent =
        'Email delivery needs a Resend connection. You can still save your draft and view signups.';
    if (unsaved && unsaved.revision !== mail.revision)
      el('notice').textContent = 'The saved draft changed. Your unsaved text is still in the editor.';
    el('count').textContent = result.signups ? rows.length.toLocaleString() : '';
    search.value = filter;
    render();
    showMessageState();
    if (exportList && rows.length) {
      const url = URL.createObjectURL(new Blob([signupCsv(rows)], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'relay-signups-' + new Date().toISOString().slice(0, 10) + '.csv';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
  } catch (error) {
    if (current.signal.aborted) return;
    const reason = errorCode(error),
      login = reason === 'login' || reason === 'owner';
    if (login) reset();
    el('hint').textContent = messages[reason] ?? messages.offline;
    el('login').hidden = !login;
    el('retry').hidden = login;
  }
}

function stage(review = false) {
  if (!mail) return;
  el('editor').hidden = review;
  el('reviewed').hidden = !review;
  el('editor-title').textContent = review ? 'Review launch email' : 'Write launch email';
  el('audience').textContent = review
    ? 'To ' + people(mail.recipients) + ' who confirmed their Relay signup.'
    : 'For everyone who confirmed a Relay signup. The weekly Orbit list stays separate.';
  el('feedback').textContent = '';
  if (review) {
    el('review-subject').textContent = mail.subject;
    el('review-body').textContent = mail.body;
    button('send').textContent = 'Send to ' + people(mail.recipients);
  }
  if (modal.open) {
    modal.scrollTop = 0;
    el('editor-title').focus();
  }
}

async function update(action: Exclude<Action, 'list'>) {
  if (busy || !mail || !request) return;
  if (action === 'review' && (!subject.value.trim() || !body.value.trim())) {
    el('feedback').textContent = messages.content;
    (!subject.value.trim() ? subject : body).focus();
    return;
  }
  if (action === 'save' && !subject.value.trim() && !body.value.trim()) {
    el('feedback').textContent = 'Write a subject or message first.';
    return;
  }
  if (action === 'send' && (el('reviewed').hidden || mail.status !== 'review')) return;
  const current = request;
  const token = signedInToken();
  if (!token) {
    reset();
    void refresh();
    return;
  }
  setBusy(true);
  el('feedback').textContent =
    action === 'send' ? 'Sending with Resend…' : action === 'save' ? 'Saving…' : 'Checking confirmed signups…';
  try {
    const result = await requestMail(
      token,
      current.signal,
      action,
      action === 'send' || action === 'resume'
        ? { revision: mail.revision, confirm: true, recipients: mail.recipients }
        : { revision: mail.revision, subject: subject.value, body: body.value },
    );
    if (current.signal.aborted || token !== signedInToken()) return;
    mail = result.mail;
    progress = result.progress;
    subject.value = mail.subject;
    body.value = mail.body;
    dirty = false;
    showMessageState();
    if (action === 'save') el('feedback').textContent = 'Draft saved.';
    if (action === 'review') stage(true);
    if (action === 'send') {
      if (mail.status === 'draft') {
        stage();
        el('feedback').textContent =
          'Resend did not accept the send. Your draft is saved. Check the connection and review it again.';
      } else {
        modal.close();
        el('notice').scrollIntoView({ block: 'nearest' });
      }
    }
  } catch (error) {
    if (current.signal.aborted) return;
    const reason = errorCode(error);
    if (reason === 'login' || reason === 'owner') {
      reset();
      void refresh();
      return;
    }
    if (action === 'resume') {
      el('notice').textContent = 'Refresh the list and check the delivery status before continuing.';
      return;
    }
    stage();
    el('feedback').textContent =
      action === 'send' && ['storage', 'offline', 'changed'].includes(reason)
        ? 'Refresh the list and check the send status in Resend before trying again.'
        : (messages[reason] ?? messages.offline);
  } finally {
    if (!current.signal.aborted) setBusy(false);
  }
}
search.oninput = () => {
  page = 0;
  render();
};
button('previous').onclick = () => {
  page--;
  render();
};
button('next').onclick = () => {
  page++;
  render();
};
button('retry').onclick = button('refresh').onclick = () => void refresh();
button('export').onclick = () => void refresh(true);
button('compose').onclick = () => {
  stage();
  modal.showModal();
  subject.focus();
};
button('close').onclick = () => modal.close();
modal.oncancel = (e) => {
  if (busy) e.preventDefault();
};
subject.oninput = body.oninput = () => {
  dirty = true;
  el('feedback').textContent = '';
  showMessageState();
};
button('save').onclick = () => void update('save');
button('review').onclick = () => void update('review');
button('edit').onclick = () => stage();
button('resume').onclick = () => void update('resume');
button('send').onclick = () => void update('send');
window.addEventListener('beforeunload', (e) => {
  if (dirty) e.preventDefault();
});
window.addEventListener('pagehide', reset);
window.addEventListener('pageshow', (e) => {
  if (e.persisted) void refresh();
});
window.addEventListener('storage', (e) => {
  if (e.key === 'decap-cms-user' || e.key === null) {
    reset();
    void refresh();
  }
});
void refresh();
