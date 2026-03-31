import { HoleEntry } from "./models";

export function createEmptyHole(holeNumber: number): HoleEntry {
  return {
    hole: holeNumber,
    par: 4,
    strokes: 0,
    putts: 0,
    penalties: 0,
  };
}
