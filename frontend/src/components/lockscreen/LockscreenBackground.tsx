import React from "react";

interface Props {
  videoUrl: string;
}

export function LockscreenBackground({ videoUrl }: Props) {
  return (
    <video
      src={videoUrl}
      autoPlay
      loop
      muted
      playsInline
      style={videoStyle}
    />
  );
}

const videoStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  filter: "brightness(0.85) saturate(0.9)"
};

