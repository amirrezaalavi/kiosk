export function SideContainer() {
  return (
    <div style={box("#1e1e1e")}>
      <span>Side Ads</span>
    </div>
  );
}

const box = (bg: string): React.CSSProperties => ({
  width: "100%",
  height: "100%",
  background: bg,
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
});
