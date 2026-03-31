import { useMemo } from "react";
import { HoleEntry } from "../data/models";
import { calculateRoundMetrics, firstPuttMap } from "../data/metrics";

/* ---------- helpers ---------- */

function pct(n: number, d: number) {
  if (d === 0) return "—";
  return Math.round((n / d) * 100) + "%";
}



/* ---------- props ---------- */

type Props = {
  holes: HoleEntry[];
  onSelectHole: (hole: number) => void;
  onClearRound: () => void;
  onFinalizeRound: () => void;
  isFinalized: boolean;
};

/* ---------- card ---------- */

function Card({
  title,
  score,
}: {
  title: string;
  score: React.ReactNode;
}) {
  return (
    <div
      style={{
      flex: "1 1 48%",
  minWidth: 140,
  maxWidth: 158,
  padding: 15,
  border: "1px solid #ddd",
  borderRadius: 8,
  background: "#f7f9fb",
  textAlign: "center",
      }}
    >
      <div style={{ fontSize: 14, color: "#666" }}>{title}</div>
      <div style={{ fontSize: 25, fontWeight: "bold" }}>{score}</div>
    </div>
  );
}

/* ---------- component ---------- */

export default function SummaryScreen({
  holes,
  isFinalized,
  onFinalizeRound,
  onClearRound,
  onSelectHole,
  setScreen,
}: Props & {
  setScreen: (screen: "home" | "entry" | "summary" | "history") => void;
}) {

  const completedHoles = holes.filter(h => (h.strokes ?? 0) > 0);

const totals = useMemo(() => {
  return calculateRoundMetrics(completedHoles);
}, [completedHoles]);
  
  const hasStrokes = holes.some(h => (h.strokes ?? 0) > 0);

   

let fwHit = 0;
let fwTotal = 0;

holes.forEach(h => {
  if (h.par !== 3 && h.fairway) {   // only count if result entered
    fwTotal++;
    if (h.fairway === "Yes") fwHit++;
  }
});

const fwPct = fwTotal ? Math.round((fwHit / fwTotal) * 100) : 0;

  const formatVsPar = (delta: number) => {
  if (delta === 0) return "E";
  return delta > 0 ? `+${delta}` : `${delta}`;
};




const score =
  completedHoles.length === 0
    ? null
    : completedHoles.reduce(
        (sum, h) => sum + (h.strokes - h.par),
        0
      );

      const totalStrokes = completedHoles.reduce(
        (sum, h) => sum + h.strokes,
        0
      );
      

const girMade = completedHoles.filter(h => h.gir).length;
const girTotal = completedHoles.length;

const showGIR = (gir?: boolean) => {
  if (gir === true) return "✓";
  if (gir === false) return "N";
  return "—";
};

const showFW = (fw?: string | null) => {
  if (!fw) return "—";
  if (fw.toLowerCase() === "yes") return "✓";
  return fw;
};


const showNum = (n?: number) => {
  return n && n > 0 ? n : "—";
};

  const scrambleDisplay = `${totals.scrambleMade}/${totals.scrambleOpps} (${pct(
    totals.scrambleMade,
    totals.scrambleOpps
  )})`;

  const sandDisplay = `${totals.sandMade}/${totals.sandOpps} (${pct(
    totals.sandMade,
    totals.sandOpps
  )})`;

  const avgFirstPutt =
    totals.firstPuttCount > 0
      ? (totals.firstPuttTotal / totals.firstPuttCount).toFixed(1)
      : "—";

      const totalPar = completedHoles.reduce((sum, h) => sum + h.par, 0);
      const vsPar = totals.score - totalPar;    

       

  return (
    <div style={{ padding: 10 }}>
      

      {isFinalized && (
        <div
        style={{
          background: "#FDFD96",
          padding: 15,
          textAlign: "center",
          fontWeight: "bold",
          marginBottom: 12,
          lineHeight: 1.4,
        }}
      >
        <div>Round Finalized — Editing Locked</div>
        <div style={{ fontSize: 14, marginTop: 4 }}>
          Start a new round to continue
        </div>
      </div>
      
      )}

      {/* TOTALS */}
      <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: 15,
    marginBottom: 20,
  }}
>
<Card
  title="Score"
  score={
    completedHoles.length === 0 ? (
      "—"
    ) : (
      <span>
        {totalStrokes}{" "}
        <span style={{ color: "#666", fontWeight: 400 }}>
          ({formatVsPar(vsPar)})
        </span>
      </span>
    )
  }
/>

<Card
  title="Putts"
  score={completedHoles.length === 0 ? "—" : totals.putts}
/>

<Card
  title="Penalties"
  score={completedHoles.length === 0 ? "—" : totals.penalties}
/>

  <Card
    title="Avg 1st Putt (ft)"    score={avgFirstPutt}
  />

  <Card
    title="GIR"
    score={      <span>        
          {totals.girMade}/{totals.girTotal}
        {" "}
        <span style={{ color: "#666", fontWeight: 400 }}>
        ({pct(totals.girMade, totals.girTotal)})
        </span>
      </span>
    }
  />

  <Card
    title="Fairways"
    score={
      <span>     
         {totals.fairwaysMade}/{totals.fairwayTotal}
       {" "}
        <span style={{ color: "#666", fontWeight: 400 }}>
        ({pct(totals.fairwaysMade, totals.fairwayTotal)})
        </span>
      </span>
    }
  />

<Card
  title="Up & Down %"
  score={
    totals.upDownAtt > 0 ? (
      <span>
        {totals.upDownMade}/{totals.upDownAtt}{" "}
        <span style={{ color: "#666", fontWeight: 400 }}>
          ({pct(totals.upDownMade, totals.upDownAtt)})
        </span>
      </span>
    ) : (
      "—"
    )
  }
/>


  <Card
    title="Sand %Good"
    score={
      <span>        
          {totals.sandMade}/{totals.sandOpps}
        {" "}
        <span style={{ color: "#666", fontWeight: 400 }}>
          ({pct(totals.sandMade, totals.sandOpps)})
        </span>
      </span>
    }
  />
</div>
 


      {/* HOLE DETAILS */}
     
      <div
  style={{
    display: "grid",
    gridTemplateColumns: ".8fr 1fr 0.7fr 0.7fr 0.7fr 0.7fr 0.7fr",
    fontWeight: 500,
    padding: "6px 0",
    borderBottom: "2px solid #ddd",
  }}
>
  <div>Hole</div>
  <div style={{ textAlign: "center" }}>Par</div>
  <div style={{ textAlign: "center" }}>Strokes</div>
  <div style={{ textAlign: "center" }}>Putts</div>
  <div style={{ textAlign: "center" }}>GIR</div>
  <div style={{ textAlign: "center" }}>FW</div>
  <div style={{ textAlign: "center" }}>Pen</div>
</div>

{holes.map((h) => (
  <div
    key={h.hole}
    onClick={() => {
      if (!isFinalized) {
        onSelectHole(h.hole);
      }
    }}
    style={{
      display: "grid",
      gridTemplateColumns: ".8fr 1fr 0.7fr 0.7fr 0.7fr 0.7fr 0.7fr",
      padding: "6px 0",
      cursor: isFinalized ? "default" : "pointer",
      color: isFinalized ? "#777" : "#000",
      borderBottom: "1px solid #eee",
      backgroundColor: h.hole % 2 ? "#f0f0f0" : "#fff",
    }}
  >
    <div>Hole {h.hole}</div>

    <div style={{ textAlign: "center" }}>{h.par}</div>

    <div style={{ textAlign: "center" }}>
      {showNum(h.strokes)}
    </div>

    <div style={{ textAlign: "center" }}>
      {showNum(h.putts)}
    </div>

    <div style={{ textAlign: "center" }}>
      {showGIR(h.gir)}
    </div>

    <div style={{ textAlign: "center" }}>
      {showFW(h.fairway)}
    </div>

    <div style={{ textAlign: "center" }}>
      {showNum(h.penalties)}
    </div>
  </div>
))}

      {/* ACTION BUTTONS */}
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
  
  <button
    onClick={onFinalizeRound}
    disabled={!hasStrokes}
    style={{
      flex: 1,
      padding: "12px 16px",
      fontSize: 16,
      borderRadius: 8,
      border: "none",
      background: hasStrokes ? "#2e7d32" : "#ccc",
      color: hasStrokes ? "white" : "#666",
      cursor: hasStrokes ? "pointer" : "not-allowed"
    }}
  >
    Finalize
  </button>

  {!hasStrokes && (
  <div style={{ fontSize: 12, color: "#777", marginTop: 6 }}>
    Enter at least one hole to finalize
  </div>
)}

  <button
    onClick={() => setScreen("home")}
    style={{
      flex: 1,
      padding: "12px 16px",
      fontSize: 16,
      borderRadius: 8,
      border: "none",
      background: "#1976d2",
      color: "white"
    }}
  >
    Home
  </button>

</div>
    </div>
  );
}
