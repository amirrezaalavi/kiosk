import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { env } from "../config/env";

const dbPath = path.resolve(env.DB_PATH);

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new Database(dbPath);

// Foreign keys ON
db.pragma("foreign_keys = ON");
