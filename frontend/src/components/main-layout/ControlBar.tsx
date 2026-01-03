export function ControlBar() {
  return (
    <div style={bar}>
      <div>TIME</div>
      <div>MUTE</div>
      <div>RETURN</div>
      <div>POWER</div>
    </div>
  );
}

const bar: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  alignItems: "center",
  textAlign: "center",
  color: "white",
  background: "#222"
};
