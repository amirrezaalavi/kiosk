export interface LayoutConfigEntity {
  key: string;
  value: string;
  updated_at: string;
}

export interface LayoutResponse {
  version: number;
  lockscreen: {
    backgroundVideoUrl: string;
    buttonIcon: {
      type: "font" | "image";
      value: string;
    };
  };
  mainLayout: {
    targetAspectRatio: string;
    containers: {
      main: { widthPct: number; heightPct: number };
      side: { widthPct: number; heightPct: number };
      controls: { heightPct: number };
      strip: { heightPct: number };
    };
  };
}
