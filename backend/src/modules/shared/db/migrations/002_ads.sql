CREATE TABLE IF NOT EXISTS ad_assets (
  id TEXT PRIMARY KEY,
  slot TEXT NOT NULL,
  file_name TEXT NOT NULL,
  storage_key TEXT NOT NULL,
  duration_seconds INTEGER,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS ad_schedules (
  id TEXT PRIMARY KEY,
  slot TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  priority INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ad_schedule_items (
  schedule_id TEXT NOT NULL,
  ad_asset_id TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  PRIMARY KEY (schedule_id, ad_asset_id),
  FOREIGN KEY (schedule_id) REFERENCES ad_schedules(id) ON DELETE CASCADE,
  FOREIGN KEY (ad_asset_id) REFERENCES ad_assets(id) ON DELETE CASCADE
);
