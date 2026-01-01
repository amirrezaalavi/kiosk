import { AdsRepository } from "./ads.repository";
import { CurrentAdsResponse } from "./ads.types";

const repo = new AdsRepository();

function nowTime(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 5); // HH:MM
}

function resolveVideoUrl(storageKey: string, slot: string): string {
  return `/media/ads/${slot}/${storageKey}`;
}

export function getCurrentAds(slot: string): CurrentAdsResponse | null {
  const schedules = repo.findActiveSchedules(slot);
  const currentTime = nowTime();

  const activeSchedule = schedules.find(
    s => s.start_time <= currentTime && currentTime < s.end_time
  );

  if (!activeSchedule) return null;

  const assets = repo.findAssetsForSchedule(activeSchedule.id);

  return {
    slot,
    rotationExpiresAt: new Date(
      new Date().toDateString() + " " + activeSchedule.end_time
    ).toISOString(),
    ads: assets.map(a => ({
      id: a.id,
      videoUrl: resolveVideoUrl(a.storage_key, slot),
      durationSeconds: a.duration_seconds ?? undefined
    }))
  };
}
