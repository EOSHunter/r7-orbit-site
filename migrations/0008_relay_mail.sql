-- D1 stores the private Relay launch message, its send lock and separate opt-ins.
CREATE TABLE IF NOT EXISTS relay_mail (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','sending','queued','unknown')),
  subject TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  audience TEXT NOT NULL DEFAULT '',
  recipients INTEGER NOT NULL DEFAULT 0,
  provider_id TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO relay_mail (id) VALUES (1);

CREATE TABLE IF NOT EXISTS relay_signups (
  email TEXT PRIMARY KEY COLLATE NOCASE,
  requested_at INTEGER NOT NULL,
  token_hash TEXT UNIQUE,
  confirmed_at INTEGER,
  CHECK ((confirmed_at IS NULL) <> (token_hash IS NULL))
);
CREATE TABLE IF NOT EXISTS relay_confirm_budget (
  day TEXT PRIMARY KEY,
  used INTEGER NOT NULL
);
