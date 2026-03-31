import { exportBackup, importBackup } from "../utils/backup";


type Props = {
  onStartNew: () => void;
onResume: () => void;
  onGoSummary: () => void;
  onGoHistory: () => void;
  onGoInfo: () => void;
  };

export default function HomeScreen({
  onStartNew,
onResume,
  onGoSummary,
  onGoHistory,
  onGoInfo,
  }: Props) {

  const primaryBtn = {
    padding: "14px 18px",
    fontSize: 18,
    fontWeight: 600,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(255,255,255,0.08",
    color: "white",
    cursor: "pointer",
  };
  
  const secondaryBtn = {
    padding: "12px 18px",
    fontSize: 16,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    cursor: "pointer",
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
  
    importBackup(file, () => {
      window.location.reload();
    });
  };
  
  
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/golf-hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          textAlign: "center",
          color: "yellow",
        }}
      >
        <h1 style={{ fontSize: 34, marginBottom: 4 }}>Fairway IQ</h1>
        <div style={{ opacity: 0.75, marginBottom: 32 }}>
          v1.1.1 · Round Intelligence
        </div>

        <div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: 14,
  }}
>


  
<button
  style={primaryBtn}
  onClick={onStartNew}
>
  Start New Round
</button>

          <button style={secondaryBtn} onClick=
          {onResume}>
            Resume Round
          </button>

          <button style={secondaryBtn} onClick={onGoSummary}>
            View Summary
          </button>

          <button style={secondaryBtn} onClick={onGoHistory}>
            History
          </button>

          <button style={secondaryBtn} onClick={onGoInfo}>
  Info
</button>
<div
  style={{
    marginTop: 24,
    textAlign: "center",
    color: "white",
    fontSize: 14,
    lineHeight: 1.4
  }}
>
  ⛳ Track your game.<br />
  Improve every round.
</div>

          <hr style={{ marginTop: 30 }} />


<div style={{ marginTop: 20 }}>

  

  
</div>



        </div>
      </div>
    </div>
  );
}
 