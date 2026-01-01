import { MediaRepository } from "./media.repository";
import { MovieDto } from "./media.types";

const repo = new MediaRepository();

function resolveStreamUrl(storageKey: string): string {
  // For now: local filesystem served by Nginx
  // Future: Ceph or CDN without changing callers
  return `/media/movies/${storageKey}`;
}

export function listMovies(): MovieDto[] {
  return repo.listActiveMovies().map(movie => ({
    id: movie.id,
    title: movie.title,
    thumbnailUrl: movie.thumbnail_url,
    durationSeconds: movie.duration_seconds ?? undefined,
    streamUrl: resolveStreamUrl(movie.storage_key)
  }));
}

export function getMovieStreamUrl(id: string): string | null {
  const movie = repo.findMovieById(id);
  if (!movie) return null;
  return resolveStreamUrl(movie.storage_key);
}
