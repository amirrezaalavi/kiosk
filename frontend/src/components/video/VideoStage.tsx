import React from "react";

interface Props {
  videoUrl: string;
  muted?: boolean;
}

export function VideoStage({ videoUrl, muted = true }: Props) {
  return (
    <div style={stage}>
      {/* Ambient background */}
      <video
        src={videoUrl}
        autoPlay
        loop
        muted
        playsInline
        style={ambientVideo}
      />

      {/* Foreground movie */}
      <div style={videoWrapper}>
        <video
          src={videoUrl}
          autoPlay
          loop
          muted={muted}
          playsInline
          style={mainVideo}
        />
      </div>
    </div>
  );
}

const stage: React.CSSProperties = {
  position: "relative",
  width: "100%",
  height: "100%",
  background: "black",
  overflow: "hidden"
};

const ambientVideo: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  filter: "blur(24px) brightness(0.5) saturate(0.9)",
  transform: "scale(1.1)" // prevents edge artifacts
};

const videoWrapper: React.CSSProperties = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1
};

const mainVideo: React.CSSProperties = {
  width: "100%",
  maxWidth: "100%",
  maxHeight: "100%",
  aspectRatio: "16 / 9",
  objectFit: "contain",
  background: "black",
  boxShadow: "0 12px 40px rgba(0,0,0,0.6)"
};
