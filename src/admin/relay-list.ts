import { normaliseEmail } from '../lib/waitlist';

export interface Signup {
  email: string;
  joined: string;
}

export class ListError extends Error {}

export type LaunchMessage = {
  status: 'draft' | 'review' | 'sending' | 'unknown' | 'queued';
  revision: number;
  recipients: number;
  subject: string;
  body: string;
};
export type Action = 'list' | 'save' | 'review' | 'send' | 'resume';
export type Result = {
  mail: LaunchMessage;
  enabled?: boolean;
  configured?: boolean;
  signups?: Signup[] | null;
  issue?: string;
  progress?: { pending: number; accepted: number; next_attempt: number; problem: string | null } | null;
};

export async function requestMail(
  token: string,
  signal: AbortSignal,
  action: Action,
  payload: object = {},
): Promise<Result> {
  const response = await fetch('/api/relay-signups?action=' + action, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/json', 'Content-Type': 'application/json' },
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    signal,
    body: JSON.stringify(payload),
  });
  if (response.status === 401) throw new ListError('login');
  if (response.status === 403) throw new ListError('owner');
  const data: Result = await response.json();
  if (!response.ok) throw new ListError(data.issue || 'offline');
  if (
    !data.mail ||
    (action === 'list' &&
      data.signups !== null &&
      (!Array.isArray(data.signups) ||
        data.signups.some(
          (s) => !s.email || normaliseEmail(s.email) !== s.email || !Number.isFinite(Date.parse(s.joined)),
        )))
  )
    throw new ListError('offline');
  return data;
}

export function signupCsv(rows: Signup[]) {
  // Prevent a leading + or - in a valid address from being interpreted as a spreadsheet formula.
  const field = (value: string) => '"' + value.replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
  return ['email,signed_up_utc', ...rows.map((s) => field(s.email) + ',' + field(s.joined))].join('\r\n') + '\r\n';
}
