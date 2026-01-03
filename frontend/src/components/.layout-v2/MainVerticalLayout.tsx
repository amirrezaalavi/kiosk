import React from "react";

interface Props {
  main: React.ReactNode;
  bottom: React.ReactNode;
}

export function MainVerticalLayout({ main, bottom }: Props) {
  return (
    <div style={container}>
      <div style={mainRow}>{main}</div>
      <div style={bottomRow}>{bottom}</div>
    </div>
  );
}

const container: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "#000"
};

const mainRow: React.CSSProperties = {
  height: "83%",
  width: "100%"
};

const bottomRow: React.CSSProperties = {
  height: "17%",
  width: "100%"
};
