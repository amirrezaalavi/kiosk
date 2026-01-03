import React from "react";
import { StartButton } from "./StartButton";

interface Props {
  onStart: () => void;
}

export function LockscreenOverlay({ onStart }: Props) {
  return (
    <div style={container}>
      <StartButton onClick={onStart} />
    </div>
  );
}

const container: React.CSSProperties = {
  position: "absolute",
  bottom: "8%",
  width: "100%",
  display: "flex",
  justifyContent: "center"
};

