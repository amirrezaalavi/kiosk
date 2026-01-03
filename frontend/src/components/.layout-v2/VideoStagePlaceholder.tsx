export function VideoStagePlaceholder() {
  return (
    <div style={box}>
      <span>VIDEO STAGE (16:9 later)</span>
    </div>
  );
}

const box: React.CSSProperties = {
  width: "100%",
  height: "100%",
  background: "#000",
  color: "#888",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 18,
  borderLeft: "1px solid #111"
};
