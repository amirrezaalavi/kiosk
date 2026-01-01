export interface MovieEntity {
  id: string;
  title: string;
  file_name: string;
  storage_key: string;
  thumbnail_url: string;
  duration_seconds: number | null;
}

export interface MovieDto {
  id: string;
  title: string;
  thumbnailUrl: string;
  durationSeconds?: number;
  streamUrl: string;
}
