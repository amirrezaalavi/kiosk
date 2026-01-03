import React from "react";

interface Props {
  active: boolean;
  durationMs?: number;
  children: React.ReactNode;
}

export function FadeScaleTransition({
  active,
  durationMs = 400,
  children
}: Props) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transition: `opacity ${durationMs}ms ease, transform ${durationMs}ms ease`,
        opacity: active ? 1 : 0,
        transform: active ? "scale(1)" : "scale(0.98)"
      }}
    >
      {children}
    </div>
  );
}
