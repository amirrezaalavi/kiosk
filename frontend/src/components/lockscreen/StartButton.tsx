import React from "react";

interface Props {
  onClick: () => void;
}

export function StartButton({ onClick }: Props) {
  return (
    <button style={button} onClick={onClick}>
      <span style={icon}>▶</span>
      <span>Start</span>
    </button>
  );
}

const button: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "16px 28px",
  fontSize: 20,
  borderRadius: 999,
  border: "none",
  background: "rgba(255,255,255,0.9)",
  color: "#000",
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(0,0,0,0.35)"
};

const icon: React.CSSProperties = {
  fontSize: 22
};

