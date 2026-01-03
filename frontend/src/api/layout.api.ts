import { apiGet } from "./client";
import type { LayoutConfig } from "../types/layout";

export function getLayout(): Promise<LayoutConfig> {
  return apiGet<LayoutConfig>("/api/v1/layout");
}
