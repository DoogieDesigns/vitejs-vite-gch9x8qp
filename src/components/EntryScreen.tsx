import React, { useRef, useEffect } from "react";
import { HoleEntry } from "../data/models";
import { ApproachDistance } from "../data/models";
import { ScrambleDistance } from "../data/models";
import Layout from "./Layout";

<div id="holeEntryTop" />


type Props = {
  holes: HoleEntry[];
  setHoles: React.Dispatch<React.SetStateAction<HoleEntry[]>>;
  currentHole: number;
  setCurrentHole: (n: number) => void;
  jumpToHole: number | null;
  onShowSummary: () => void;
  isFinalized: boolean;
};

export default function EntryScreen({
  holes,
  setHoles,
  currentHole,
  setCurrentHole,
  onShowSummary,
  isFinalized,
}: Props) {
  const hole = holes[currentHole - 1];
  if (!hole) return null;

  

  const navBtn = {
    padding: "12px 18px",
    borderRadius: 8,
    fontSize: 16,
    border: "none",
  };
  const navBase = {
    padding: "12px 18px",
    borderRadius: 8,
    fontSize: 16,
    border: "none",
    minWidth: 90,
  };
  

  const scrollRef = useRef<HTMLDivElement>(null);
  
    
  const fairwayOptions = ["L", "Yes", "R"] as const;

  const approachOptions: ApproachDistance[] = [
    "25-50",
    "50-100",
    "100-150",
    "150-175",
    ">175",
  ];

  const scrambleOptions: ScrambleDistance[] = [
    "None",
    "<5",
    "<10",
    "<15",
    "<20",
    ">20",
  ];

  const updateHole = (updated: HoleEntry) => {
    if (isFinalized) return;

    const gir =
      updated.strokes > 0 &&
      updated.strokes - updated.putts <= updated.par - 2;

    setHoles((prev) => {
      const copy = [...prev];
      copy[currentHole - 1] = {
        ...updated,
        gir,
        approach: updated.par === 3 ? undefined : updated.approach,
        scrambleDistance: gir ? undefined : updated.scrambleDistance,
        scrambleMade: gir ? undefined : updated.scrambleMade,
        sandResult: gir ? undefined : updated.sandResult,
      };
      return copy;

      useEffect(() => {
        const top = document.getElementById("holeEntryTop");
        if (top) {
          top.scrollIntoView({ behavior: "auto" });
        }
      }, [currentHole]);
    });
  };

  return (
    
    <div id="holeEntryTop"
     style={{ padding: 0, paddingBottom: 140, minHeight: "100vh",}}
    >

      <h2 style={{ marginTop: 8, marginBottom: 8 }}>Hole {hole.hole}</h2>

      <h3 style={{ color: "blue",margin: "16px 0 4px" }}>Par</h3>

      {[3, 4, 5, 6].map((p) => (
        <button
        key={p}
        onClick={() => {
          if (isFinalized) return;
          updateHole({
            ...hole,
            par: p,
          });
        }}
        style={{
          margin: 4,
          padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background:
            hole.par === p && !isFinalized ? "#2e7d32" : "#ddd",
          opacity: isFinalized ? 0.6 : 1,
          cursor: isFinalized ? "not-allowed" : "pointer",
        }}
      >
        {p}
      </button>
      
      ))}

<h3 style={{ color: "blue",margin: "16px 0 4px" }}>Total Strokes</h3>

      {Array.from({ length: (hole.par * 2)+2 }, (_, i) => i + 1).map((n) => (
        <button
        key={n}
        onClick={() => {
          if (isFinalized) return;
          updateHole({
            ...hole,
            strokes: n,
          });
        }}
        style={{
          margin: 4,
          padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background:
            hole.strokes === n && !isFinalized ? "#2e7d32" : "#ddd",
          opacity: isFinalized ? 0.6 : 1,
          cursor: isFinalized ? "not-allowed" : "pointer",
        }}
      >
        {n}
      </button>
      
      ))}

<h3 style={{ color: "blue",margin: "16px 0 4px" }}>Putts</h3>

{[0, 1, 2, 3, 4].map((p) => (
  <button
    key={p}
    onClick={() => {
      if (isFinalized) return;
      updateHole({ ...hole, putts: p });
    }}
    style={{
      margin: 4,
      padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
      background:
        hole.putts === p && !isFinalized ? "#2e7d32" : "#ddd",
      opacity: isFinalized ? 0.6 : 1,
      cursor: isFinalized ? "not-allowed" : "pointer",
    }}
  >
    {p}
  </button>
))}


<hr style={{ margin: "16px 0 16px" }} />

<h3 style={{ color: "blue",margin: "16px 0 4px" }}>
  First Putt Distance (ft)
</h3>

<div style={{ marginTop: 10 }}>
  {(["N/A", "<3", "3-6", "6-10", "10-20", ">20"] as const).map((opt) => {
    const lockedToNA = hole.putts === 0;
    const isNA = opt === "N/A";

    const disabled =
      isFinalized || (lockedToNA && !isNA);

    const active =
      hole.firstPuttDistance === opt ||
      (lockedToNA && isNA);

      const colors = {
  primary: "#1976d2",   // Next
  secondary: "#90caf9", // Prev (enabled)
  summary: "#455a64",   // View Summary
  disabledBg: "#ccc",
  disabledText: "#666",
};


    return (
      <button
        key={opt}
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          updateHole({
            ...hole,
            firstPuttDistance: opt,
          });
        }}
        style={{
          margin: 4,
          padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background: active ? "#2e7d32" : "#ddd",
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        {opt}
      </button>
    );
  })}
</div>





      <div style={{ marginTop: 10, fontSize: 18 }}>
        <strong style={{ color: "blue",marginRight: 20 }}>GIR Ind :</strong>
        {hole.gir ? "Yes" : "No"}
      </div> 

      

      {hole.par > 3 && (
        <>
          <h3 style={{ color: "blue",margin: "16px 0 4px" }}>Fairway</h3>

          {fairwayOptions.map((opt) => (
            <button
            key={opt}
            onClick={() => {
              if (isFinalized) return;
              updateHole({
                ...hole,
                fairway: opt,
              });
            }}
            style={{
              margin: 4,
              padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
              background:
                hole.fairway === opt && !isFinalized ? "#2e7d32" : "#ddd",
              opacity: isFinalized ? 0.6 : 1,
              cursor: isFinalized ? "not-allowed" : "pointer",
            }}
          >
            {opt}
          </button>
          
          ))}
        </>
      )}

<h3 style={{ color: "blue",margin: "16px 0 4px" }}>Penalties</h3>

      {[0, 1, 2, 3, 4].map((p) => (
        <button
        key={p}
        onClick={() => {
          if (isFinalized) return;
          updateHole({
            ...hole,
            penalties: p,
          });
        }}
        style={{
          margin: 4,
          padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background:
            hole.penalties === p && !isFinalized ? "#2e7d32" : "#ddd",
          opacity: isFinalized ? 0.6 : 1,
          cursor: isFinalized ? "not-allowed" : "pointer",
        }}
      >
        {p}
      </button>
      
      ))}

      {hole.par > 3 && (
        <>
          <h3 style={{ color: "blue",margin: "16px 0 4px" }}>FW Approach Dist</h3>

          {approachOptions.map((opt) => (
            <button
            key={opt}
            onClick={() => {
              if (isFinalized) return;
              updateHole({
                ...hole,
                approach: opt,
              });
            }}
            style={{
              margin: 4,
              padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
              background:
                hole.approach === opt && !isFinalized ? "#2e7d32" : "#ddd",
              opacity: isFinalized ? 0.6 : 1,
              cursor: isFinalized ? "not-allowed" : "pointer",
            }}
          >
            {opt}
          </button>
          
          ))}
        </>
      )}

      {!hole.gir && (
        <>
          <h3 style={{ color: "blue",margin: "16px 0 4px" }}>Scramble Distance (yds)</h3>

          {scrambleOptions.map((opt) => (
            <button
            key={opt}
            onClick={() => {
              if (isFinalized) return;
              updateHole({
                ...hole,
                scrambleDistance: opt === "None" ? undefined : opt,
              });
            }}
            style={{
              margin: 4,
              padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background:
          (hole.scrambleDistance ?? "None") === opt && !isFinalized
            ? "#2e7d32"
            : "#ddd",
        
              opacity: isFinalized ? 0.6 : 1,
              cursor: isFinalized ? "not-allowed" : "pointer",
            }}
          >
            {opt}
          </button>
          
          ))}
        </>
      )}

      {!hole.gir && (
        <>
          <h3 style={{ color: "blue",margin: "16px 0 4px" }}>Greenside Sand</h3>
          {(["None", "Good", "OK", "Poor"] as const).map((opt) => (
  <button
    key={opt}
    onClick={() => {
      if (isFinalized) return;
      updateHole({
        ...hole,
        sandResult: opt === "None" ? undefined : opt,
      });
    }}
            style={{
              margin: 4,
              padding: "10px 16px",
          minWidth: 44,
          minHeight: 44,
          background:
          (hole.sandResult ?? "None") === opt && !isFinalized
            ? "#2e7d32"
            : "#ddd",
        
        
              opacity: isFinalized ? 0.6 : 1,
              cursor: isFinalized ? "not-allowed" : "pointer",
            }}
          >
            {opt}
          </button>
          
          ))}
        </>
      )}

<div
  style={{
    marginTop: 24,
    paddingTop: 16,
    borderTop: "1px solid #ccc",
    display: "flex",
    gap: 12,
    justifyContent: "space-between",
    flexWrap: "wrap",

  }}
  
>

<button
  disabled={currentHole === 1}
  onClick={() => {
    setCurrentHole(currentHole - 1);
    window.scrollTo(0, 0);
  }}
  style={{
    ...navBase,
    background: currentHole === 1 ? "#f5f5f5" : "white",
    color: "#333",
    border:
      currentHole === 1
        ? "none"
        : "1px solid #cfcfcf",
    opacity: currentHole === 1 ? 0.5 : 1,
    cursor: currentHole === 1 ? "not-allowed" : "pointer",
  }}
>
  Prev
</button>



<button
  disabled={currentHole >= 18}
  onClick={() => {
    if (currentHole >= 18) return;
    const copy = [...holes];
    if (!copy[currentHole]) {
      copy.push({
        hole: currentHole + 1,
        par: 4,
        strokes: 0,
        putts: 0,
        penalties: 0,
      });
    }
    setHoles(copy);
    setCurrentHole(currentHole + 1);
    window.scrollTo(0, 0);
  }}
  style={{
    ...navBase,
    background: currentHole >= 18 ? "#90caf9" : "#1976d2",
    color: "white",
    opacity: currentHole >= 18 ? 0.6 : 1,
    cursor: currentHole >= 18 ? "not-allowed" : "pointer",
  }}
>
  Next
</button>



<button

  onClick={onShowSummary}
    style={{
    ...navBase,
    background: "white",
    color: "#1976d2",
    border: "2px solid #1976d2",
  }}
>
  View Summary
</button>


      </div>
    </div>
  );
}

