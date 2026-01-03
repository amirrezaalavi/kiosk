import React from "react";

interface Props {
  heightPct?: number;
}

export function ScreenFade({ heightPct = 30 }: Props) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: `${heightPct}%`,
        background:
          "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0))",
        pointerEvents: "none"
      }}
    />
  );
}

