import React from "react";

interface Props {
  controls: React.ReactNode;
  video: React.ReactNode;
}

export function MainContentRow({ controls, video }: Props) {
  return (
    <div style={row}>
      <div style={controlsCol}>{controls}</div>
      <div style={videoCol}>{video}</div>
    </div>
  );
}

const row: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex"
};

const controlsCol: React.CSSProperties = {
  width: "15%",
  height: "100%",
  background: "#111"
};

const videoCol: React.CSSProperties = {
  width: "85%",
  height: "100%",
  background: "#000"
};
