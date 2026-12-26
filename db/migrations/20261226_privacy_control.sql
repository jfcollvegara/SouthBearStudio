-- Privacy control room: addressed by the existing authenticated SouthBear API.
CREATE TABLE IF NOT EXISTS sb_privacy_tasks (
 task_id TEXT PRIMARY KEY,
 status TEXT NOT NULL CHECK(status IN ('pending','implemented','verified','not_applicable')),
 evidence TEXT NOT NULL DEFAULT '',
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sb_privacy_records (
 id TEXT PRIMARY KEY,
 kind TEXT NOT NULL CHECK(kind IN ('right','incident','review')),
 category TEXT NOT NULL,
 reference TEXT NOT NULL,
 received_at TEXT NOT NULL,
 deadline_at TEXT,
 status TEXT NOT NULL CHECK(status IN ('open','closed')),
 summary TEXT NOT NULL DEFAULT '',
 actions TEXT NOT NULL DEFAULT '',
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS sb_privacy_records_kind_date ON sb_privacy_records(kind,received_at DESC);
