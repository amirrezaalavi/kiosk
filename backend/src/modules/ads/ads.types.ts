export interface AdAssetEntity {
  id: string;
  slot: string;
  file_name: string;
  storage_key: string;
  duration_seconds: number | null;
}

export interface AdScheduleEntity {
  id: string;
  slot: string;
  start_time: string;
  end_time: string;
  priority: number;
}

export interface AdPlaylistItem {
  id: string;
  videoUrl: string;
  durationSeconds?: number;
}

export interface CurrentAdsResponse {
  slot: string;
  rotationExpiresAt: string;
  ads: AdPlaylistItem[];
}
