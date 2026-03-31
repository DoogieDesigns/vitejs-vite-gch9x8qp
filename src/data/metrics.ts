import { HoleEntry } from "./models";

export type RoundMetrics = {
  score: number;
  putts: number;
  penalties: number;

  girMade: number;
  girTotal: number;

  fairwaysMade: number;
  fairwayTotal: number;

  scrambleMade: number;
  scrambleOpps: number;

  sandMade: number;
  sandOpps: number;

  upDownMade: number;
  upDownAtt: number;

  firstPuttTotal: number;
  firstPuttCount: number;
};

export const firstPuttMap: Record<string, number> = {
  "N/A": 0,
  "<3": 2,
  "3-6": 4.5,
  "6-10": 8,
  "10-20": 15,
  ">20": 25,
};

export function calculateRoundMetrics(holes: HoleEntry[]): RoundMetrics {
  let metrics: RoundMetrics = {
    score: 0,
    putts: 0,
    penalties: 0,

    girMade: 0,
    girTotal: 0,

    fairwaysMade: 0,
    fairwayTotal: 0,

    scrambleMade: 0,
    scrambleOpps: 0,

    sandMade: 0,
    sandOpps: 0,

    upDownMade: 0,
    upDownAtt: 0,

    firstPuttTotal: 0,
    firstPuttCount: 0,
  };

  holes.forEach((h) => {
    if (!h.strokes) return;

    metrics.score += h.strokes;
    metrics.putts += h.putts ?? 0;
    metrics.penalties += h.penalties ?? 0;
    

    // GIR
    metrics.girTotal++;
    if (h.gir) metrics.girMade++;

   // Fairways (only count when a result exists)
if (h.par > 3 && h.fairway) {
  metrics.fairwayTotal++;

  if (h.fairway === "Yes") {
    metrics.fairwaysMade++;
  }
}

    // Scramble (legacy metric)
if (!h.gir && h.scrambleDistance && h.scrambleDistance !== "None") {
  metrics.scrambleOpps++;
  if ((h.putts ?? 0) <= 1) metrics.scrambleMade++;
}

    // Sand
if (h.sandResult && h.sandResult !== "None") {
  metrics.sandOpps++;
  if (h.sandResult === "Good") metrics.sandMade++;
}

   // ✅ Up & Down
const hadScramble = h.scrambleDistance != null;
const hadSand = h.sandResult != null;

if (hadScramble || hadSand) {
  metrics.upDownAtt++;

  if ((h.putts ?? 0) <= 1) {
    metrics.upDownMade++;
  }
}


    // First Putt
    if (
      h.firstPuttDistance &&
      h.firstPuttDistance !== "N/A" &&
      firstPuttMap[h.firstPuttDistance] !== undefined
    ) {
      metrics.firstPuttTotal += firstPuttMap[h.firstPuttDistance];
      metrics.firstPuttCount++;
    }
  });

  return metrics;
}