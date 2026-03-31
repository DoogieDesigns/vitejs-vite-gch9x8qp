interface Props {
  screen: string;
  courseName: string;
}

export default function AppHeader({ screen, courseName }: Props) {
  const title =
    screen === "entry"
      ? courseName || "Current Round"
      : screen === "summary"
      ? "Round Summary"
      : screen === "history"
      ? "Round History"
      : screen === "info"
      ? "App Info - v1.1.1"
      : "Home";

  return (
    <div
      style={{
        borderBottom: "1px solid #e0e0e0",
        paddingBottom: 6,
        marginBottom: 6,
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: "bold",
        }}
      >
        Golf Stats Tracker
      </div>

      <div
        style={{
          fontSize: 14,
          color: "#666",
          marginTop: 2,
        }}
      >
        {title}
      </div>
    </div>
  );
}