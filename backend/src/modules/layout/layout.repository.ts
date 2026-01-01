import { Repository } from "../shared/db/repository";
import { LayoutConfigEntity } from "./layout.types";

export class LayoutRepository extends Repository {
  findByKey(key: string): LayoutConfigEntity | undefined {
    return this.db
      .prepare(
        `SELECT key, value, updated_at
         FROM layout_config
         WHERE key = ?`
      )
      .get(key) as LayoutConfigEntity | undefined;
  }
}
