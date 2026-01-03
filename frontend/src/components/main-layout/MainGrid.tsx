import React from "react";

interface Props {
  side: React.ReactNode;
  main: React.ReactNode;
  controls: React.ReactNode;
  strip: React.ReactNode;
}

export function MainGrid({ side, main, controls, strip }: Props) {
  return (
    <div style={grid}>
      <div style={sideCell}>{side}</div>
      <div style={mainCell}>{main}</div>
      <div style={controlsCell}>{controls}</div>
      <div style={stripCell}>{strip}</div>
    </div>
  );
}

const grid: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "grid",
  gridTemplateColumns: "25% 75%",
  gridTemplateRows: "80% 8% 12%",
  background: "#000"
};

const sideCell: React.CSSProperties = {
  gridColumn: "1 / 2",
  gridRow: "1 / 2",
  border: "1px solid #333"
};

const mainCell: React.CSSProperties = {
  gridColumn: "2 / 3",
  gridRow: "1 / 2",
  border: "1px solid #333"
};

const controlsCell: React.CSSProperties = {
  gridColumn: "1 / 3",
  gridRow: "2 / 3",
  border: "1px solid #444"
};

const stripCell: React.CSSProperties = {
  gridColumn: "1 / 3",
  gridRow: "3 / 4",
  border: "1px solid #444"
};
