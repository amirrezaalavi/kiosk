export function LockscreenPage() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: "white" }}>Lockscreen</h1>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};
