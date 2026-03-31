import React from "react";
import { useState, useEffect } from "react";
import type { StoredRound } from "../data/models";
import Layout from "./Layout";
import { calculateRoundMetrics, firstPuttMap } from "../data/metrics";

function pct(made: number, att: number) {
  if (!att) return null;
  return +((made / att) * 100).toFixed(0);
}

function formatVsPar(v: number | null) {
  if (v == null) return "—";
  if (v === 0) return "E";
  return v > 0 ? `+${v}` : `${v}`;
}

type HistoryTab = "metrics" | "rounds";


function getVsPar(round: StoredRound | null): number | null {
  if (!round?.holes) return null;

  const completedHoles = round.holes.filter(
    h => (h.strokes ?? 0) > 0
  );

  if (completedHoles.length === 0) return null;

  const totalStrokes = completedHoles.reduce(
    (sum, h) => sum + (h.strokes ?? 0),
    0
  );

  const totalPar = completedHoles.reduce(
    (sum, h) => sum + (h.par ?? 0),
    0
  );

  const result = totalStrokes - totalPar;

  
  return result;
}

/* ---------- TYPES ---------- */


type NormalizedRound = { 
  strokes: number;
  diff: number;
  putts: number;
  threePutts: number;
  penalties: number;
  holesPlayed: number;

  girMade: number;
  girAtt: number;

  fairwayMade: number;
  fairwayAtt: number;

  upDownMade: number;
  upDownAtt: number;

  sandSaveMade: number;
  sandSaveAtt: number;

  scrambleMade: number;
  scrambleAtt: number;

  bunkerGood: number;
  bunkerAtt: number;

  par3Strokes: number;
  par3Holes: number;

  par4Strokes: number;
  par4Holes: number;

  par5Strokes: number;
  par5Holes: number;

  par6Strokes: number;
  par6Holes: number;

  appr25_50Made: number;
  appr25_50Att: number;

  appr50_100Made: number;
  appr50_100Att: number;

  appr100_150Made: number;
  appr100_150Att: number;

  appr150_175Made: number;
  appr150_175Att: number;

  appr175PlusMade: number;
  appr175PlusAtt: number;

  firstPuttTotal: number;
  firstPuttCount: number;
  rawPutts: number;

  birdieCount: number;
  parCount: number;
  bogeyCount: number;
  doublePlusCount: number;


};

/* ---------- HELPERS ---------- */


/* ---------- normalizeRound ----------------------------------------------- */

function normalizeRound(r: StoredRound): NormalizedRound | null {
  let strokes = 0;
  let par = 0;
  let holes = 0;
  let putts = 0;
  let threePutts = 0;
  let penalties = 0;

  let firstPuttTotal = 0;
  let firstPuttCount = 0;

  let girMade = 0;
  let girAtt = 0;

  let fairwayMade = 0;
  let fairwayAtt = 0;

  let upDownMade = 0;
  let upDownAtt = 0;

  let sandSaveMade = 0;
  let sandSaveAtt = 0;

  let scrambleMade = 0;
  let scrambleAtt = 0;

  let bunkerGood = 0;
  let bunkerAtt = 0;

  let par3Strokes = 0;
  let par3Holes = 0;

  let par4Strokes = 0;
  let par4Holes = 0;

  let par5Strokes = 0;
  let par5Holes = 0;

  let par6Strokes = 0;
  let par6Holes = 0;

  let appr25_50Made = 0;
  let appr25_50Att = 0;

  let appr50_100Made = 0;
  let appr50_100Att = 0;

  let appr100_150Made = 0;
  let appr100_150Att = 0;

  let appr150_175Made = 0;
  let appr150_175Att = 0;

  let appr175PlusMade = 0;
  let appr175PlusAtt = 0;

  let birdieCount = 0;
  let parCount = 0;
  let bogeyCount = 0;
  let doublePlusCount = 0;
  let rawPutts = 0;




  r.holes.forEach(h => {
    if (!h.strokes || h.strokes <= 0) return;

    strokes += h.strokes;
    par += h.par;
    holes++;

    putts += h.putts ?? 0;
    if ((h.putts ?? 0) >= 3) threePutts++;

    rawPutts += h.putts ?? 0;

    penalties += h.penalties ?? 0;

   

 
        

    /* ---- GIR ---- */
    if (h.gir !== undefined) {
      girAtt++;
      if (h.gir) girMade++;
    }

    


    /* ---- Fairway ---- */
    if (h.par >= 4 && h.fairway !== undefined) {
      fairwayAtt++;
      if (h.fairway === "Yes"){
        fairwayMade++;
      }
    }
    

   /* ---- Up & Down ---- */
if (h.gir === false) {
  const hadScramble = h.scrambleDistance != null;
  const hadSand = h.sandResult != null;

  if (hadScramble || hadSand) {
    upDownAtt++;

    const onePuttOrBetter = (h.putts ?? 0) <= 1;
    if (onePuttOrBetter) {
      upDownMade++;
    }
    
  }
}

if (
  h.firstPuttDistance &&
  h.firstPuttDistance !== "N/A" &&
  firstPuttMap[h.firstPuttDistance] !== undefined
) {
  firstPuttTotal += firstPuttMap[h.firstPuttDistance];
  firstPuttCount++;
}

/* ---- Sand Save ---- */
if (h.sandResult != null) {
  sandSaveAtt++;

  if (h.gir === false && h.strokes <= h.par) {
    sandSaveMade++;
  }
}

/* ---- Bunker Quality ---- */
if (h.sandResult != null) {
  bunkerAtt++;

  if (h.sandResult === "Good") {
    bunkerGood++;
  }
}
    /* ---- Scramble (no GIR but par or better) ---- */
    if (h.gir === false) {
      scrambleAtt++;
      if (h.strokes <= h.par) scrambleMade++;
    }
    /* ---- Avg by Par ---- */
    if (h.par === 3) {
      par3Strokes += h.strokes;
      par3Holes++;
    }
    if (h.par === 4) {
      par4Strokes += h.strokes;
      par4Holes++;
    }
    if (h.par === 5) {
      par5Strokes += h.strokes;
      par5Holes++;
    }
    if (h.par === 6) {
      par6Strokes += h.strokes;
      par6Holes++;
    }

 /* ---- Hole Distribution ---- */

    if (!h.strokes || h.strokes <= 0) return;

const diff = h.strokes - h.par;

if (diff <= -1) birdieCount++;
else if (diff === 0) parCount++;
else if (diff === 1) bogeyCount++;
else if (diff >= 2) doublePlusCount++;

   /* ---- Approach Accuracy ---- */

if (h.approach) {   // <- use correct property name

  const bucket = h.approach;

  const success =
    !h.sandResult &&
    !h.scrambleDistance;

  if (bucket === "25-50") {
    appr25_50Att++;
    if (success) appr25_50Made++;
  }

  else if (bucket === "50-100") {
    appr50_100Att++;
    if (success) appr50_100Made++;
  }

  else if (bucket === "100-150") {
    appr100_150Att++;
    if (success) appr100_150Made++;
  }

  else if (bucket === "150-175") {
    appr150_175Att++;
    if (success) appr150_175Made++;
  }

  else if (bucket === ">175") {
    appr175PlusAtt++;
    if (success) appr175PlusMade++;
  }
}


    
    
  });

  if (!holes) return null;

  const factor = 18 / holes;

  return {
    strokes: strokes * factor,
    diff: (strokes - par) * factor,
    putts: putts * factor,
    threePutts: threePutts * factor,
    penalties: penalties * factor,
    holesPlayed: holes,

    girMade,
    girAtt,

    fairwayMade,
    fairwayAtt,

    upDownMade,
    upDownAtt,

    sandSaveMade,
    sandSaveAtt,

    scrambleMade,
    scrambleAtt,

    bunkerGood,
    bunkerAtt, 

    par3Strokes,
    par3Holes,

    par4Strokes,
    par4Holes,

    par5Strokes,
    par5Holes,

    par6Strokes,
    par6Holes,

    appr25_50Made,
    appr25_50Att,

    appr50_100Made,
    appr50_100Att,

    appr100_150Made,
    appr100_150Att,

    appr150_175Made,
    appr150_175Att,
    
    appr175PlusMade,
    appr175PlusAtt,

    firstPuttTotal,
    firstPuttCount,

    birdieCount,
    parCount,
    bogeyCount,
    doublePlusCount,

    rawPutts,


  };
}

/* ---------- averageRounds -------------------------------------- */

function averageRounds(rounds: StoredRound[]) {
  const normalized = rounds
    .map(normalizeRound)
    .filter(Boolean) as NormalizedRound[];

  if (!normalized.length) return null;

  const totals = normalized.reduce(
    (acc, r) => {
      acc.strokes += r.strokes;
      acc.diff += r.diff;
      acc.putts += r.putts;
      acc.threePutts += r.threePutts;
      acc.penalties += r.penalties;
  
      acc.holesPlayed += r.holesPlayed;
  
      acc.girMade += r.girMade;
      acc.girAtt += r.girAtt;

      acc.fwMade += r.fairwayMade;
      acc.fwAtt += r.fairwayAtt;

      acc.udMade += r.upDownMade;
      acc.udAtt += r.upDownAtt;

      acc.ssMade += r.sandSaveMade;
      acc.ssAtt += r.sandSaveAtt;

      acc.scrMade += r.scrambleMade;
      acc.scrAtt += r.scrambleAtt;

      acc.bunkerGood += r.bunkerGood;
      acc.bunkerAtt += r.bunkerAtt;

      acc.par3Strokes += r.par3Strokes;
      acc.par3Holes += r.par3Holes;

      acc.par4Strokes += r.par4Strokes;
      acc.par4Holes += r.par4Holes;

      acc.par5Strokes += r.par5Strokes;
      acc.par5Holes += r.par5Holes;

      acc.par6Strokes += r.par6Strokes;
      acc.par6Holes += r.par6Holes;

      acc.appr25_50Made += r.appr25_50Made;
      acc.appr25_50Att += r.appr25_50Att;

      acc.appr50_100Made += r.appr50_100Made;
      acc.appr50_100Att += r.appr50_100Att;

      acc.appr100_150Made += r.appr100_150Made;
      acc.appr100_150Att += r.appr100_150Att;

      acc.appr150_175Made += r.appr150_175Made;
      acc.appr150_175Att += r.appr150_175Att;

      acc.appr175PlusMade += r.appr175PlusMade;
      acc.appr175PlusAtt += r.appr175PlusAtt;

      acc.firstPuttTotal += r.firstPuttTotal;
      acc.firstPuttCount += r.firstPuttCount;

      acc.birdieCount += r.birdieCount;
      acc.parCount += r.parCount;
      acc.bogeyCount += r.bogeyCount;
      acc.doublePlusCount += r.doublePlusCount;

      acc.rawPutts += r.rawPutts;




      return acc;
    },
    {
      strokes: 0,
      diff: 0,
      putts: 0,
      threePutts: 0,
      penalties: 0,
      holesPlayed: 0,

      girMade: 0,
      girAtt: 0,

      fwMade: 0,
      fwAtt: 0,

      udMade: 0,
      udAtt: 0,

      ssMade: 0,
      ssAtt: 0,

      scrMade: 0,
      scrAtt: 0,

      bunkerGood: 0,
      bunkerAtt: 0,

      par3Strokes: 0,
      par3Holes: 0,

      par4Strokes: 0,
      par4Holes: 0,

      par5Strokes: 0,
      par5Holes: 0,

      par6Strokes: 0,
      par6Holes: 0,

      appr25_50Made: 0,
      appr25_50Att: 0,

      appr50_100Made: 0,
      appr50_100Att: 0,

      appr100_150Made: 0,
      appr100_150Att: 0,

      appr150_175Made: 0,
      appr150_175Att: 0,

      appr175PlusMade: 0,
      appr175PlusAtt: 0,

      firstPuttTotal: 0,
      firstPuttCount: 0,

      birdieCount: 0,
      parCount: 0,
      bogeyCount: 0,
      doublePlusCount: 0,

      rawPutts: 0,

    
    }
  );

  const count = normalized.length;

  
  return {
    strokes: +(totals.strokes / count).toFixed(1),
    diff: +(totals.diff / count).toFixed(1),
    putts: +(totals.putts / count).toFixed(1),
    threePutts: +(totals.threePutts / count).toFixed(1),
    penalties: +(totals.penalties / count).toFixed(1),

    puttsPerHole:
    totals.holesPlayed > 0 && totals.rawPutts != null
      ? +(totals.rawPutts / totals.holesPlayed).toFixed(1)
      : null,

    avgFirstPutt:
  totals.firstPuttCount > 0
    ? +(totals.firstPuttTotal / totals.firstPuttCount).toFixed(1)
    : null,

    girPct: pct(totals.girMade, totals.girAtt),
    fwPct: pct(totals.fwMade, totals.fwAtt),
    upDownPct: pct(totals.udMade, totals.udAtt),
    sandPct: pct(totals.ssMade, totals.ssAtt),
    scramblePct: pct(totals.scrMade, totals.scrAtt),
    bunkerPct: pct(totals.bunkerGood, totals.bunkerAtt),

    par3Avg:
  totals.par3Holes > 0
    ? +(totals.par3Strokes / totals.par3Holes).toFixed(1)
    : null,

par4Avg:
  totals.par4Holes > 0
    ? +(totals.par4Strokes / totals.par4Holes).toFixed(1)
    : null,

par5Avg:
  totals.par5Holes > 0
    ? +(totals.par5Strokes / totals.par5Holes).toFixed(1)
    : null,

par6Avg:
  totals.par6Holes > 0
    ? +(totals.par6Strokes / totals.par6Holes).toFixed(1)
    : null,

    birdiePct: pct(totals.birdieCount, totals.holesPlayed),
    parPct: pct(totals.parCount, totals.holesPlayed),
    bogeyPct: pct(totals.bogeyCount, totals.holesPlayed),
    doublePlusPct: pct(totals.doublePlusCount, totals.holesPlayed),

    birdieCount: totals.birdieCount,
    parCount: totals.parCount,
    bogeyCount: totals.bogeyCount,
    doublePlusCount: totals.doublePlusCount,

    appr25_50Pct: pct(totals.appr25_50Made, totals.appr25_50Att),
    appr50_100Pct: pct(totals.appr50_100Made, totals.appr50_100Att),
    appr100_150Pct: pct(totals.appr100_150Made, totals.appr100_150Att),
    appr150_175Pct: pct(totals.appr150_175Made, totals.appr150_175Att),
    appr175PlusPct: pct(totals.appr175PlusMade, totals.appr175PlusAtt),




  };
}


function highlight(last: number | null, avg: number | null, higherIsWorse = true) {
  if (last == null || avg == null) return false;
  return higherIsWorse ? last > avg : last < avg;
}


/* ---------- COMPONENT ---------- */



export default function HistoryScreen({
  history,
  setHistory,
  setScreen,
}: {
  history: StoredRound[];
  setHistory: React.Dispatch<React.SetStateAction<StoredRound[]>>;
  setScreen: (screen: "home" | "entry" | "summary" | "history") => void;
}) {
  
  const [tab, setTab] = useState<HistoryTab>("metrics");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);
  

  const rounds = history ?? [];
  const validRounds = rounds.filter(
    r => r.holes?.some(h => (h.strokes ?? 0) > 0)
  );

    const [roundToDelete, setRoundToDelete] = useState<string | null>(null);
  const roundBeingDeleted = rounds.find(r => r.id === roundToDelete);
  const [showAvgInfo, setShowAvgInfo] = useState(false);
  const deleteCourse = roundBeingDeleted?.course
  ? roundBeingDeleted.course.split("•")[0].trim()
  : "Unknown Course";

  const deleteDate = roundBeingDeleted?.date
  ? new Date(roundBeingDeleted.date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  : "";
 
 const lastRound = validRounds.length
? validRounds[validRounds.length - 1]
: null;
const last5 = validRounds.slice(-5);
const lastRoundHoles = lastRound
? lastRound.holes.filter(h => (h.strokes ?? 0) > 0).length
: 0;
  const last5Holes =
    last5 && last5.length > 0
    ? last5.reduce(
        (sum, r) =>
          sum + (r?.holes?.filter(h => h.strokes && h.strokes > 0)?.length ?? 0),
        0
      )
    : 0;

    
    

    const lastNorm = lastRound ? normalizeRound(lastRound) : null;

      

    const lastActual = lastRound
      ? {
          strokes: lastRound.holes.reduce((s, h) => s + (h.strokes || 0), 0),
          putts: lastRound.holes.reduce((s, h) => s + (h.putts || 0), 0),
          penalties: lastRound.holes.reduce((s, h) => s + (h.penalties || 0), 0),
          holesPlayed: lastRound.holes.filter(h => (h.strokes ?? 0) > 0).length,
        }
      : null;

      

   const avg5 = averageRounds(last5);

   const avgFirstPuttLast =
  lastNorm && lastNorm.firstPuttCount > 0
    ? +(lastNorm.firstPuttTotal / lastNorm.firstPuttCount).toFixed(1)
    : null;

    const generateCSV = (history: StoredRound[]) => {
      const escape = (val: any) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;
  
    const header = [
      "Date",
      "Course",
      "RoundID",
      "Hole",
      "Par",
      "Strokes",
      "Putts",
      "FirstPuttDistance",
      "GIR",
      "Fairway",
      "Penalties",
      "ApproachDistance",
      "ScrambleDistance",
      "SandResult"
    ];
  
    const rows: string[][] = [];
  
    history.forEach(round => {
      round.holes.forEach(hole => {
        rows.push([
          escape(round.date),
          escape(round.course),
          escape(round.id),
          escape(hole.hole ?? ""),
          escape(hole.par ?? ""),
          escape(hole.strokes ?? ""),
          escape(hole.putts ?? ""),
          escape(hole.firstPuttDistance),
          escape(hole.gir ? "Yes" : "No"),
          escape(hole.fairway),
          escape(hole.penalties ?? 0),
          escape(hole.approach),
          escape(hole.scrambleDistance),
          escape(hole.sandResult)
        ]);
      });
    });
  
    const csvContent = [
      header.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");
  
    return "\uFEFF" + csvContent;
  };

   
  
  
  
  const handleExport = () => {
    if (!history || history.length === 0) {
      alert("No rounds to export.");
      return;
    }
  
    const csv = generateCSV(history);
  
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
  
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "golf_history_export.csv");
  
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  

    
  if (!lastNorm) {
    return (
      <Layout
        footer={
          <>
            <button
              onClick={handleExport}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 8,
                border: "1px solid #ccc",
                background: "#fff",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Export CSV
            </button>
  
            <button
              onClick={() => setScreen("home")}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 8,
                border: "none",
                background: "#1976d2",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Back to Home
            </button>
          </>
        }
      >
        <div style={{ padding: 20, textAlign: "center" }}>
          No rounds available yet
        </div>
      </Layout>
    );
  }

  
  const puttsPerHole = lastRound
  ? (() => {
      const completed = lastRound.holes.filter(
        h => (h.strokes ?? 0) > 0
      );

      if (!completed.length) return null;

      const totalPutts = completed.reduce(
        (sum, h) => sum + (h.putts ?? 0),
        0
      );

      
      return +(totalPutts / completed.length).toFixed(1);
    })()
  : null;

    const lastRoundHolesArr = lastRound
  ? lastRound.holes.filter(h => (h.strokes ?? 0) > 0)
  : [];


const lastRoundPar = lastRoundHolesArr.reduce(
  (sum, h) => sum + h.par,
  0
);

const vsPar = getVsPar(lastRound);


const birdiePctLast = pct(lastNorm.birdieCount, lastNorm.holesPlayed);
    const parPctLast = pct(lastNorm.parCount, lastNorm.holesPlayed);
    const bogeyPctLast = pct(lastNorm.bogeyCount, lastNorm.holesPlayed);
    const doublePlusPctLast = pct(lastNorm.doublePlusCount, lastNorm.holesPlayed);
            
      const girPct = pct(lastNorm.girMade, lastNorm.girAtt);
      const fwPct = pct(lastNorm.fairwayMade, lastNorm.fairwayAtt);
      const upDownPct = pct(lastNorm.upDownMade, lastNorm.upDownAtt);
      const sandPct = pct(lastNorm.sandSaveMade, lastNorm.sandSaveAtt);
      const scramblePct = pct(lastNorm.scrambleMade, lastNorm.scrambleAtt);
      
      const par3AvgLast =  lastNorm.par3Holes > 0
    ? +(lastNorm.par3Strokes / lastNorm.par3Holes).toFixed(1)
    : null;

    const par4AvgLast =   lastNorm.par4Holes > 0
    ? +(lastNorm.par4Strokes / lastNorm.par4Holes).toFixed(1)
    : null;

    const par5AvgLast =   lastNorm.par5Holes > 0
    ? +(lastNorm.par5Strokes / lastNorm.par5Holes).toFixed(1)
    : null;

    const par6AvgLast =   lastNorm.par6Holes > 0
    ? +(lastNorm.par6Strokes / lastNorm.par6Holes).toFixed(1)
    : null;


      const bunkerPctLast =       lastNorm.bunkerAtt > 0
    ? lastNorm.bunkerGood / lastNorm.bunkerAtt
    : null;

    const lastRoundSPH =
  lastRound && lastRound.holes
    ? (
        lastRound.holes.reduce((sum, h) => sum + (h.strokes || 0), 0) /
        lastRound.holes.filter(h => (h.strokes ?? 0) > 0).length
      ).toFixed(1)
    : null;

    const last5SPH =
  last5.length > 0
    ? (
        last5.reduce(
          (sum, r) =>
            sum +
            (r.holes.reduce((s, h) => s + (h.strokes || 0), 0) /
              r.holes.filter(h => (h.strokes ?? 0) > 0).length),
          0
        ) / last5.length
      ).toFixed(1)
    : null;

    const appr25_50PctLast = pct(lastNorm.appr25_50Made, lastNorm.appr25_50Att);
    const appr50_100PctLast = pct(lastNorm.appr50_100Made, lastNorm.appr50_100Att);
    const appr100_150PctLast = pct(lastNorm.appr100_150Made, lastNorm.appr100_150Att);
    const appr150_175PctLast = pct(lastNorm.appr150_175Made, lastNorm.appr150_175Att);
    const appr175PlusPctLast = pct(lastNorm.appr175PlusMade, lastNorm.appr175PlusAtt);


          

    const rows = [
      
      {
        label: "Holes Played",
        last: lastRoundHoles || "-",
        avg: last5Holes || "-",
        lastValue: lastRoundHoles,
        avgValue: last5Holes,
        higherIsWorse: false,
        noTrend: true
      },
            {
        label: "Strokes",
        last: lastActual?.strokes ?? "-",
        avg: avg5?.strokes ?? "—",
        lastValue: lastNorm.strokes,
        avgValue: avg5?.strokes ?? null,
        higherIsWorse: true,
      },
      {
        label: "Score vs Par (+/-)",
        last: formatVsPar(vsPar),   // ✅ correct
        avg:
          avg5?.diff != null
            ? avg5.diff > 0
              ? `+${avg5.diff}`
              : avg5.diff.toString()
            : "—",      
            lastValue: vsPar,
        avgValue: avg5?.diff ?? null,
        higherIsWorse: true,
      },
      {
        label: "Strokes / Hole",
        last: lastRoundSPH ?? "-",
        avg: last5SPH ?? "-",
        lastValue: Number(lastRoundSPH),
        avgValue: Number(last5SPH),
        higherIsWorse: true
      },
           
      {
        label: "Total Putts",
        last: lastActual?.putts ?? "-",
        avg: avg5?.putts ?? "—",
        lastValue: lastNorm.putts,
        avgValue: avg5?.putts ?? null,
        higherIsWorse: true,
      },
      {
        label: "Putts per Hole",
        last: puttsPerHole ?? "—",
        avg: avg5?.puttsPerHole ?? "—",
        lastValue: puttsPerHole,
        avgValue: avg5?.puttsPerHole ?? null,
        higherIsWorse: true,
      },
      {
        label: "3+ Putts",
        last: lastRound
  ? lastRound.holes.filter(
      h => (h.strokes ?? 0) > 0 && (h.putts ?? 0) >= 3
    ).length
  : "—",
        avg: avg5?.threePutts ?? "—",
        lastValue: lastRound
  ? lastRound.holes.filter(
      h => (h.strokes ?? 0) > 0 && (h.putts ?? 0) >= 3
    ).length
  : null,
        avgValue: avg5?.threePutts ?? null,
        higherIsWorse: true,
      },
      {
        label: "Penalties",
        last: lastActual?.penalties ?? "-",
        avg: avg5?.penalties ?? "—",
        lastValue: lastNorm.penalties,
        avgValue: avg5?.penalties ?? null,
        higherIsWorse: true,
      },
    
      // Percent metrics (higher is better → false)
    
      {
        label: "GIR %",
        last: girPct != null ? `${girPct}%` : "—",
        avg: avg5?.girPct != null ? `${avg5.girPct}%` : "—",
        lastValue: girPct,
        avgValue: avg5?.girPct ?? null,
        higherIsWorse: false,
      },
      {
        label: "Fairway %",
        last: fwPct != null ? `${fwPct}%` : "—",
        avg: avg5?.fwPct != null ? `${avg5.fwPct}%` : "—",
        lastValue: fwPct,
        avgValue: avg5?.fwPct ?? null,
        higherIsWorse: false,
      },
      {
        label: "Scrambling %",
        last: scramblePct != null ? `${scramblePct}%` : "—",
        avg: avg5?.scramblePct != null ? `${avg5.scramblePct}%` : "—",
        lastValue: scramblePct,
        avgValue: avg5?.scramblePct ?? null,
        higherIsWorse: false,
      },
      {
        label: "Up & Down %",
        last: upDownPct != null ? `${upDownPct}%` : "—",
        avg: avg5?.upDownPct != null ? `${avg5.upDownPct}%` : "—",
        lastValue: upDownPct,
        avgValue: avg5?.upDownPct ?? null,
        higherIsWorse: false,
      },
      {
        label: "Sand Save %",
        last: sandPct != null ? `${sandPct}%` : "—",
        avg: avg5?.sandPct != null ? `${avg5.sandPct}%` : "—",
        lastValue: sandPct,
        avgValue: avg5?.sandPct ?? null,
        higherIsWorse: false,
      },
      {
        label: "Bunker % 'Good'",
        last: bunkerPctLast != null ? `${Math.round(bunkerPctLast * 100)}%` : "—",
        avg: avg5?.bunkerPct != null ? `${avg5.bunkerPct}%` : "—",
        lastValue: bunkerPctLast != null ? bunkerPctLast * 100 : null,
        avgValue: avg5?.bunkerPct ?? null,
        higherIsWorse: false,
      },
      {
        label: "# Birdie or Better",
        last: `${lastNorm.birdieCount} (${birdiePctLast ?? "—"}%)`,
        avg: avg5?.birdiePct != null
          ? `${avg5.birdieCount ?? "—"} (${avg5.birdiePct}%)`
          : "—",
        lastValue: birdiePctLast,
        avgValue: avg5?.birdiePct ?? null,
        higherIsWorse: false,
      },
      {
        label: "# Par",
        last: `${lastNorm.parCount} (${parPctLast ?? "—"}%)`,
        avg: avg5?.parPct != null
          ? `${avg5.parCount ?? "—"} (${avg5.parPct}%)`
          : "—",
        lastValue: parPctLast,
        avgValue: avg5?.parPct ?? null,
        noTrend: true,
      },
      {
        label: "# Bogey",
        last: `${lastNorm.bogeyCount} (${bogeyPctLast ?? "—"}%)`,
        avg: avg5?.bogeyPct != null
          ? `${avg5.bogeyCount ?? "—"} (${avg5.bogeyPct}%)`
          : "—",
        lastValue: bogeyPctLast,
        avgValue: avg5?.bogeyPct ?? null,
        higherIsWorse: true,
      },
      {
        label: "# Dbl Bogey +",
        last: `${lastNorm.doublePlusCount} (${doublePlusPctLast ?? "—"}%)`,
        avg: avg5?.doublePlusPct != null
          ? `${avg5.doublePlusCount ?? "—"} (${avg5.doublePlusPct}%)`
          : "—",
        lastValue: doublePlusPctLast,
        avgValue: avg5?.doublePlusPct ?? null,
        higherIsWorse: true,
      },
      {
        label: "Par 3 Avg",
        last: par3AvgLast != null ? par3AvgLast.toFixed(1) : "—",
        avg: avg5?.par3Avg != null ? avg5.par3Avg.toFixed(1) : "—",
        lastValue: par3AvgLast,
        avgValue: avg5?.par3Avg ?? null,
        higherIsWorse: true,
      },
      
      {
        label: "Par 4 Avg",
        last: par4AvgLast != null ? par4AvgLast.toFixed(1) : "—",
        avg: avg5?.par4Avg != null ? avg5.par4Avg.toFixed(1) : "—",
        lastValue: par4AvgLast,
        avgValue: avg5?.par4Avg ?? null,
        higherIsWorse: true,
        format: (v: number | null) => (v == null ? "—" : v.toFixed(1))
      },
      {
        label: "Par 5 Avg",
        last: par5AvgLast != null ? par5AvgLast.toFixed(1) : "—",
        avg: avg5?.par5Avg != null ? avg5.par5Avg.toFixed(1) : "—",
        lastValue: par5AvgLast,
        avgValue: avg5?.par5Avg ?? null,
        higherIsWorse: true,
        format: (v: number | null) => (v == null ? "—" : v.toFixed(1))
      },
      {
        label: "Par 6 Avg",
        last: par6AvgLast != null ? par6AvgLast.toFixed(1) : "—",
        avg: avg5?.par6Avg != null ? avg5.par6Avg.toFixed(1) : "—",
        lastValue: par6AvgLast,
        avgValue: avg5?.par6Avg ?? null,
        higherIsWorse: true,
        format: (v: number | null) => (v == null ? "—" : v.toFixed(1))
      },

      {
        label: "Avg 1st Putt (ft)",
        last: avgFirstPuttLast ?? "—",
        avg: avg5?.avgFirstPutt ?? "—",
        lastValue: avgFirstPuttLast,
        avgValue: avg5?.avgFirstPutt ?? null,
        higherIsWorse: true,
      },

      {
        label: "Appr% 25–50",
        last: appr25_50PctLast != null ? `${appr25_50PctLast}%` : "—",
        avg: avg5?.appr25_50Pct != null ? `${avg5.appr25_50Pct}%` : "—",
        lastValue: appr25_50PctLast,
        avgValue: avg5?.appr25_50Pct ?? null,
        higherIsWorse: false,
        },
      {
        label: "Appr% 50–100",
        last: appr50_100PctLast != null ? `${appr50_100PctLast}%` : "—",
        avg: avg5?.appr50_100Pct != null ? `${avg5.appr50_100Pct}%` : "—",
        lastValue: appr50_100PctLast,
        avgValue: avg5?.appr50_100Pct ?? null,
        higherIsWorse: false,
         },
      {
        label: "Appr% 100–150",
        last: appr100_150PctLast != null ? `${appr100_150PctLast}%` : "—",
        avg: avg5?.appr100_150Pct != null ? `${avg5.appr100_150Pct}%` : "—",
        lastValue: appr100_150PctLast,
        avgValue: avg5?.appr100_150Pct ?? null,
        higherIsWorse: false,
        },
      {
        label: "Appr% 150–175",
        last: appr150_175PctLast != null ? `${appr150_175PctLast}%` : "—",
        avg: avg5?.appr150_175Pct != null ? `${avg5.appr150_175Pct}%` : "—",
        lastValue: appr150_175PctLast,
        avgValue: avg5?.appr150_175Pct ?? null,
        higherIsWorse: false,
         },
      {
        label: "Appr% >175",
        last: appr175PlusPctLast != null ? `${appr175PlusPctLast}%` : "—",
         avg: avg5?.appr175PlusPct != null ? `${avg5.appr175PlusPct}%` : "—",
        lastValue: appr175PlusPctLast,
        avgValue: avg5?.appr175PlusPct ?? null,
        higherIsWorse: false,
          },

      
  ];

  const opportunityRows = rows.filter(
    r =>
      r.lastValue != null &&
      r.avgValue != null &&
      (r.higherIsWorse
        ? r.lastValue > r.avgValue
        : r.lastValue < r.avgValue)
  );
  
  let biggestOpportunity: string | null = null;
  
  
  if (opportunityRows.length) {
    const worst = opportunityRows.reduce((prev, curr) => {
      const prevDiff = Math.abs((prev.lastValue ?? 0) - (prev.avgValue ?? 0));
const currDiff = Math.abs((curr.lastValue ?? 0) - (curr.avgValue ?? 0));
      return currDiff > prevDiff ? curr : prev;
    });
    biggestOpportunity = worst.label;
  }
  

  const successRows = rows.filter(
    r =>
      r.lastValue != null &&
      r.avgValue != null &&
      (
        r.higherIsWorse
          ? r.lastValue < r.avgValue
          : r.lastValue > r.avgValue
      )
  );
  
  let biggestSuccess: string | null = null;
  
  if (successRows.length) {
    const best = successRows.reduce((prev, curr) => {
      const prevDiff = Math.abs(prev.lastValue! - prev.avgValue!);
      const currDiff = Math.abs(curr.lastValue! - curr.avgValue!);
      return currDiff > prevDiff ? curr : prev;
    });
  
    biggestSuccess = best.label;
  }

  const confirmDeleteRound = () => {
       if (!roundToDelete) return;
  
    const updated = history.filter(r => r.id !== roundToDelete);
  
    setHistory(updated);
    localStorage.setItem("roundHistory", JSON.stringify(updated));
  
    setRoundToDelete(null);
  };

  return (
    <Layout
      footer={
        <>
          <button
            onClick={handleExport}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: 8,
              border: "1px solid #ccc",
              background: "#fff",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Export CSV
          </button>
  
          <button
            onClick={() => setScreen("home")}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: 8,
              border: "none",
              background: "#1976d2",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Back to Home
          </button>
        </>
      }
    >
  
 <div style={{ padding: 10, paddingBottom: 80 }}>
  {/* TAB BAR */}
  <div
        style={{
          display: "flex",
          marginBottom: 16,
          borderBottom: "1px solid #ccc"
        }}
      >
         <button
          onClick={() => setTab("metrics")}
          style={{
            flex: 1,
            padding: 10,
            fontWeight: tab === "metrics" ? "bold" : "normal",
            borderBottom: tab === "metrics" ? "3px solid #2e7d32" : "none"
          }}
        >
          Metrics
        </button>
        <button
          onClick={() => setTab("rounds")}
          style={{
            flex: 1,
            padding: 10,
            fontWeight: tab === "rounds" ? "bold" : "normal",
            borderBottom: tab === "rounds" ? "3px solid #2e7d32" : "none"
          }}
        >
          Rounds
        </button>
  
       
      </div>
      {/* ROUNDS TAB */}
{tab === "rounds" && (
  <>
    {validRounds.length === 0 ? (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        No finalized rounds yet
      </div>
    ) : (
      <div
  style={{
    marginTop: 10,
    paddingBottom: 80
  }}
>
{validRounds
  .slice()
  .reverse()
  .map((round) => {
   
    const completedHoles = round.holes.filter(
      h => (h.strokes ?? 0) > 0
    );
    
    const holes = completedHoles;
    
    const holesPlayed = holes.length;
    
    const totalStrokes = holes.reduce(
      (sum, h) => sum + (h.strokes || 0),
      0
    );
    
    const totalPar = holes.reduce((sum, h) => sum + h.par, 0);
    
    const vsPar = totalStrokes - totalPar;
    
    const vsParDisplay =
      vsPar === 0
        ? "(E)"
        : vsPar > 0
        ? `(+${vsPar})`
        : `(${vsPar})`;
    
    const girMade = holes.filter(h => h.gir).length;
    const girAtt = holes.length;
    
    const fwMade = holes.filter(h => h.fairway === "Yes").length;
    const fwAtt = holes.filter(
      h => h.par >= 4 && h.fairway
    ).length;
    
    const putts = holes.reduce(
      (sum, h) => sum + (h.putts || 0),
      0
    );
    
    const penalties = holes.reduce(
      (sum, h) => sum + (h.penalties || 0),
      0
    );
            
            return (
              <div
  key={round.id}
  style={{
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    background: "#fafafa",
    position: "relative"
  }}
>
                <div style={{ fontWeight: 600 }}>
  {round.course || "Unknown Course"} •{" "}
  <span
  style={{
    fontWeight: 400,
    color: "#777",
    fontSize: 14
  }}
>
    {new Date(round.date).toLocaleDateString()}
  </span>
</div>

                <div style={{ marginTop: 4 }}>
                <div style={{ marginTop: 4 }}>
                Score: <b>{totalStrokes}</b> • Par {totalPar} • {vsParDisplay} • {holesPlayed} Holes
                <div
                style={{
                marginTop: 6,
                fontSize: 14,
                color: "#555",
                display: "flex",
gap: 16,
flexWrap: "wrap"
                }}
                >
                <div>GIR {girMade}/{girAtt}</div>
                <div>FW {fwMade}/{fwAtt}</div>
                <div>Putts {putts}</div>
                <div>Penalties {penalties}</div>
                
                <button
  onClick={() => setRoundToDelete(round.id)}
  style={{
    position: "absolute",
    top: 8,
    right: 8,
    fontSize: 12,
    background: "#eee",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer"
  }}
>
🗑 Delete
</button>
                </div>
                </div>
                </div>
              </div>
            );
          })}
      </div>
    )}
  </>
)}
      
  
      {/* METRICS TAB */}
      {tab === "metrics" && (
        <>
        
          {biggestOpportunity && (
            <div style={{ marginBottom: 12, fontWeight: 600, color: "#b00020" }}>
              Biggest Opportunity: ↓ {biggestOpportunity}
            </div>
          )}
  
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr",
              fontWeight: 600,
              marginBottom: 8,
              position: "sticky",
              top: 0,
              background: "#fff",
              zIndex: 1,
              paddingTop: 8,
            }}
          >
            <div>Metric</div>
            <div style={{ textAlign: "center" }}>Last Rd</div>
            <div
  onClick={() => setShowAvgInfo(true)}
  style={{
    textAlign: "center",
    cursor: "pointer"
  }}
>
  Last5 Avg ⓘ (Adj)
</div>
          </div>
  
            {rows.map((r, i) => {
           const isOpportunity =
           !r.noTrend &&
           r.lastValue != null &&
           r.avgValue != null &&
           (r.higherIsWorse
             ? r.lastValue > r.avgValue
             : r.lastValue < r.avgValue);

            return (
              <div
                key={r.label}
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1fr 1fr",
                padding: "8px 0",
                borderTop: "1px solid #ddd",
                borderBottom: r.label === "Holes Played" ? "2px solid #bbb" : "none",
                background: i % 2 === 0 ? "#f5f5f5" : "#ffffff",
                color: r.label === "Holes Played" ? "#555" : "#000"
              }}
            >
                <div>{r.label}</div>

                <div
                  style={{
                    textAlign: "center",
                    color: isOpportunity ? "#b00020" : "#000",
                    fontWeight: isOpportunity ? 700 : 400,
                  }}
                >
                  {isOpportunity
                    ? r.higherIsWorse
                      ? "↑ "
                      : "↓ "
                    : ""}
                  {r.last}
                </div>

                <div style={{ textAlign: "center" }}>{r.avg}</div>
              </div>
            );
          })}

          </>
        )}
  
  </div>
  
  {/* DELETE CONFIRM MODAL */}
  {roundToDelete && (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 20,
          borderRadius: 10,
          width: 260,
          textAlign: "center"
        }}
      >
        
      
      <div style={{ marginBottom: 16 }}>
  <div style={{ marginBottom: 6 }}>
    Delete this round?
  </div>

  <div style={{ fontSize: 14, color: "#555" }}>
    {deleteCourse} • {deleteDate}
  </div>
</div>
  
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => setRoundToDelete(null)}
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "#fff"
            }}
          >
            Cancel
          </button>
  
          <button
            onClick={confirmDeleteRound}
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 6,
              border: "none",
              background: "#c62828",
              color: "#fff"
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )}
  {showAvgInfo && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}
  >
    <div
      style={{ 
        background: "#fff",
        padding: 20,
        borderRadius: 10,
        width: 280,
        textAlign: "center"
      }}
    >
      <div style={{ marginBottom: 16 }}>
        Short rounds are normalized to 18 holes before being included
        in the Last 5 average. This allows fair comparison between
        9-hole and 18-hole rounds.
      </div>

      <button
        onClick={() => setShowAvgInfo(false)}
        style={{
          padding: 10,
          borderRadius: 6,
          border: "none",
          background: "#1976d2",
          color: "white",
          width: "100%"
        }}
      >
        Return
      </button>
    </div>
  </div>
)}
  </Layout>
  );
  }