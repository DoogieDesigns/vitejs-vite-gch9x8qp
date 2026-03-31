import { HoleEntry } from "./models";
import { StoredRound } from "./models";

/* ---------- CURRENT ROUND ---------- */

const ROUND_KEY = "golf-current-round";

export interface StoredRoundState {
  holes: HoleEntry[];
  currentHole: number;
  isFinalized: boolean;
}

export function saveRound(data: StoredRoundState) {
  localStorage.setItem(ROUND_KEY, JSON.stringify(data));
}

export function loadRound(): StoredRoundState | null {
  const raw = localStorage.getItem(ROUND_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearRound() {
  localStorage.removeItem(ROUND_KEY);
}

/* ---------- HISTORY ---------- */


const HISTORY_KEY = "golf-round-history";

export function saveHistory(rounds: StoredRound[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(rounds));
}

export function loadHistory(): StoredRound[] {
  const raw = localStorage.getItem(HISTORY_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
