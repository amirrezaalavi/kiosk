export function StripContainer() {
  return (
    <div style={box}>
      <span>Strip Ads</span>
    </div>
  );
}

const box: React.CSSProperties = {
  width: "100%",
  height: "100%",
  background: "#2a2a2a",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};
