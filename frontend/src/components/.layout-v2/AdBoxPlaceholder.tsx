interface Props {
  label: string;
}

export function AdBoxPlaceholder({ label }: Props) {
  return (
    <div style={box}>
      <span>{label}</span>
    </div>
  );
}

const box: React.CSSProperties = {
  width: "100%",
  height: "100%",
  background: "#1f1f1f",
  color: "#aaa",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 16
};
