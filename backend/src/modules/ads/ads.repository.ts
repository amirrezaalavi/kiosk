import { Repository } from "../shared/db/repository";
import { AdAssetEntity, AdScheduleEntity } from "./ads.types";

export class AdsRepository extends Repository {
  findActiveSchedules(slot: string): AdScheduleEntity[] {
    return this.db
      .prepare(
        `SELECT id, slot, start_time, end_time, priority
         FROM ad_schedules
         WHERE slot = ?
         ORDER BY priority DESC`
      )
      .all(slot) as AdScheduleEntity[];
  }

  findAssetsForSchedule(scheduleId: string): AdAssetEntity[] {
    return this.db
      .prepare(
        `SELECT
           a.id,
           a.slot,
           a.file_name,
           a.storage_key,
           a.duration_seconds
         FROM ad_assets a
         JOIN ad_schedule_items i
           ON i.ad_asset_id = a.id
         WHERE i.schedule_id = ?
           AND a.is_active = 1
         ORDER BY i.order_index ASC`
      )
      .all(scheduleId) as AdAssetEntity[];
  }
}
