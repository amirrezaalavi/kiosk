import fs from "fs";
import path from "path";
import { db } from "./sqlite";

const migrationsDir = path.join(__dirname, "migrations");

db.prepare(`
  CREATE TABLE IF NOT EXISTS _migrations (
    id TEXT PRIMARY KEY,
    applied_at TEXT NOT NULL
  )
`).run();

type MigrationRow = {
  id: string;
};

const applied = new Set(
  (db
    .prepare(`SELECT id FROM _migrations`)
    .all() as MigrationRow[])
    .map(r => r.id)
);

const files = fs
  .readdirSync(migrationsDir)
  .filter(f => f.endsWith(".sql"))
  .sort();

for (const file of files) {
  if (applied.has(file)) continue;

  const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");

  db.transaction(() => {
    db.exec(sql);
    db.prepare(
      `INSERT INTO _migrations (id, applied_at) VALUES (?, ?)`
    ).run(file, new Date().toISOString());
  })();

  console.log(`[db] applied migration ${file}`);
}
