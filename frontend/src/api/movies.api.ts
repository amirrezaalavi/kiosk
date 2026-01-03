import { apiGet } from "./client";
import type { Movie } from "../types/movie";

export function getMovies(): Promise<{ movies: Movie[] }> {
  return apiGet<{ movies: Movie[] }>("/api/v1/movies");
}
