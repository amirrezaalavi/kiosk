import { Repository } from "../shared/db/repository";
import { MovieEntity } from "./media.types";

export class MediaRepository extends Repository {
  listActiveMovies(): MovieEntity[] {
    return this.db
      .prepare(
        `SELECT
          id,
          title,
          file_name,
          storage_key,
          thumbnail_url,
          duration_seconds
         FROM movies
         WHERE is_active = 1
         ORDER BY created_at DESC`
      )
      .all() as MovieEntity[];
  }

  findMovieById(id: string): MovieEntity | undefined {
    return this.db
      .prepare(
        `SELECT
          id,
          title,
          file_name,
          storage_key,
          thumbnail_url,
          duration_seconds
         FROM movies
         WHERE id = ? AND is_active = 1`
      )
      .get(id) as MovieEntity | undefined;
  }
}
