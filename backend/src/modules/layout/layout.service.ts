import { LayoutRepository } from "./layout.repository";
import { LayoutResponse } from "./layout.types";

const repo = new LayoutRepository();

function defaultLayout(): LayoutResponse {
  return {
    version: 1,
    lockscreen: {
      backgroundVideoUrl: "/media/system/lockscreen.mp4",
      buttonIcon: {
        type: "font",
        value: "io-power"
      }
    },
    mainLayout: {
      targetAspectRatio: "16:10",
      containers: {
        main: { widthPct: 75, heightPct: 75 },
        side: { widthPct: 25, heightPct: 75 },
        controls: { heightPct: 10 },
        strip: { heightPct: 15 }
      }
    }
  };
}

export function getLayoutConfig(): LayoutResponse {
  const row = repo.findByKey("layout");

  if (!row) {
    return defaultLayout();
  }

  try {
    const parsed = JSON.parse(row.value) as LayoutResponse;
    return parsed;
  } catch {
    return defaultLayout();
  }
}
