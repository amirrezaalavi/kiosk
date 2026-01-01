import { getCurrentAds } from "./ads.scheduler";
import { CurrentAdsResponse } from "./ads.types";

export function fetchCurrentAds(slot: string): CurrentAdsResponse {
  const result = getCurrentAds(slot);
  if (!result) {
    return {
      slot,
      rotationExpiresAt: new Date(Date.now() + 5 * 60_000).toISOString(),
      ads: []
    };
  }
  return result;
}
