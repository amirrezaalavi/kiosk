import { Repository } from "./shared/db/repository";

export class MoviesRepository extends Repository {
  listActive() {
    return this.db
      .prepare(`SELECT * FROM movies WHERE is_active = 1 ORDER BY created_at DESC`)
      .all();
  }

  findById(id: string) {
    return this.db
      .prepare(`SELECT * FROM movies WHERE id = ? AND is_active = 1`)
      .get(id);
  }
}
