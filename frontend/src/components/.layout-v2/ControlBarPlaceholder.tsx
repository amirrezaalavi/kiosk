export function ControlBarPlaceholder() {
  return (
    <div style={box("#222")}>
      <span>CONTROL BAR</span>
    </div>
  );
}

const box = (bg: string): React.CSSProperties => ({
  width: "100%",
  height: "100%",
  background: bg,
  color: "#bbb",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14
});
