import React from "react";

interface Props {
  leftAd: React.ReactNode;
  rightAd: React.ReactNode;
}

export function BottomAdsRow({ leftAd, rightAd }: Props) {
  return (
    <div style={row}>
      <div style={cell}>{leftAd}</div>
      <div style={cell}>{rightAd}</div>
    </div>
  );
}

const row: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex"
};

const cell: React.CSSProperties = {
  width: "50%",
  height: "100%",
  background: "#1a1a1a",
  borderLeft: "1px solid #222"
};
