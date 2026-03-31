// src/data/models.ts

// ----- Enums / Types for selections -----

export type FairwayResult = "L" | "Yes" | "R";
export type  Result = "yes" | "no";
export type ScrambleResult = "yes" | "no";
export type ScrambleDistance =
| "None"
| "<5"
| "<10"
| "<15"
| "<20"
| ">20"
export type SandResult = "None" | "Good" | "OK" | "Poor";

export type FirstPuttDistance =
  | "N/A"
  | "<3"
  | "3-6"
  | "6-10"
  | "10-20"
  | ">20";



// Approach distance buckets you defined earlier
export type ApproachDistance =
| "1-25"
| "25-50"
| "50-100"
| "100-150"
| "150-175"
| ">175";

// ----- Hole entry -----


export interface HoleEntry {
  hole: number;
  par: number;
  strokes: number;
  putts: number;
  penalties: number;

  firstPuttDistance?: FirstPuttDistance;

  
  approach?: ApproachDistance;
  fairway?: FairwayResult;   // ✅ ADD
  scrambleDistance?: ScrambleDistance;
  sandResult?: SandResult;

  gir?: boolean;
  scrambleMade?: boolean;
}

// ----- Round -----

export interface StoredRound {
  id: string;
  date: string;
  course: string;
  holes: HoleEntry[];

}