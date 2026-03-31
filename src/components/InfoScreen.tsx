import { useState } from "react";

type Props = {
  roundsCount: number;
  onBack: () => void;
  onClearHistory: () => void;
};

export default function InfoScreen({ roundsCount, onBack, onClearHistory }: Props) {

  const [tapCount, setTapCount] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);
  

  return (
    <div style={{ padding: 0, maxWidth: 500, margin: "0 auto" }}>

      {/* ABOUT HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10
        }}
      >
        <h2 style={{ margin: 0 }}>About</h2>

        <div style={{ fontSize: 16, color: "#777" }}>
          madejustforfun_byDuke
        </div>
      </div>

      <p>
        Golf Round Tracker records key statistics during your
        <br /> round to help identify strengths and areas for improvement.
      </p>

      <h2>Definitions</h2>

      <p><b>GIR (Green in Regulation)</b> – Green reached in par <br/>minus two strokes.</p>

      <p><b>Up & Down</b> – Recovery shot, Scramble or Sand with <br/>1 Putt or less.</p>

      <p><b>Scramble Distance</b> – Distance of the recovery <br/>shot when attempting an up & down.</p>

      <p><b>Scrambling</b> – Missed the green but able to save par.</p>

      <p><b>Sand Save</b> – Saved Par from greenside bunker.</p>

      <p><b>Greenside Sand</b> – Result of bunker shot near the green. How did you rate it?</p>

      <p><b>Appr %</b> – Approach Accuracy % hit Green from distance.</p>

      <p><b>History Last5 Avg</b> – Shorter rounds are normalized to <br/>18 holes for fair comparison. EG: a 9 hole round is avg to <br/>18 before included in Last 5 avg.</p>

      <h2>Data</h2>

      <p
        onClick={() => {
          const newCount = tapCount + 1;
          setTapCount(newCount);

          if (newCount >= 3) {
            setShowAdmin(true);
          }
        }}
        style={{ cursor: "pointer" }}
      >
        Rounds Recorded: {roundsCount}
      </p>

      {showAdmin && (
        <>
          <h2>Admin Tools</h2>

          <button
            onClick={onClearHistory}
            style={{
              marginTop: 10,
              padding: "12px 16px",
              width: "100%",
              fontSize: 16,
              background: "#c62828",
              color: "white",
              border: "none",
              borderRadius: 8
            }}
          >
            Clear Local History
          </button>
        </>
      )}

      <button
        onClick={onBack}
        style={{
          marginTop: 20,
          padding: "12px 16px",
          width: "100%",
          fontSize: 16,
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: 8
        }}
      >
        Back to Home
      </button>

    </div>
  );
}