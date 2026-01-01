import React from "react";

interface Props {
  children: React.ReactNode;
}

export function AspectRatioWrapper({ children }: Props) {
  return (
    <div style={outerStyle}>
      <div style={innerStyle}>
        {children}
      </div>
    </div>
  );
}

const outerStyle: React.CSSProperties = {
  width: "100vw",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "black"
};

const innerStyle: React.CSSProperties = {
  aspectRatio: "16 / 10",
  width: "100%",
  maxHeight: "100%",
  maxWidth: "100%",
  background: "black",
  position: "relative"
};
