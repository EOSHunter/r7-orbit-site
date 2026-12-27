-- Only a confirmed D1 address can be queued. Removing a signup also removes any pending delivery.
CREATE TABLE IF NOT EXISTS relay_outbox (
  email TEXT PRIMARY KEY COLLATE NOCASE REFERENCES relay_signups(email) ON DELETE CASCADE,
  unsubscribe_hash TEXT UNIQUE,
  batch_id TEXT,
  accepted_at INTEGER
);

-- A receipt has no email addresses. It survives removal for accurate usage and send history.
CREATE TABLE IF NOT EXISTS relay_receipts (
  batch_id TEXT PRIMARY KEY,
  accepted_at INTEGER NOT NULL DEFAULT (unixepoch()),
  recipients INTEGER NOT NULL,
  provider_ids TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS relay_dispatch (
  id INTEGER PRIMARY KEY CHECK (id=1),
  scope TEXT NOT NULL,
  next_attempt INTEGER NOT NULL DEFAULT 0,
  batch_limit INTEGER NOT NULL DEFAULT 100,
  problem TEXT
);
