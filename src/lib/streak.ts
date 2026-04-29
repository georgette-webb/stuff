import { addDays, format, parseISO } from "date-fns";
import type { Entry } from "../types";

/** Walk backwards from `today` counting consecutive days that have an entry. */
export function currentStreak(entries: Record<string, Entry>, todayIso: string): number {
  let streak = 0;
  let cursor = parseISO(todayIso);
  // If today has no entry yet, start from yesterday — today's slot is still "open".
  if (!entries[todayIso]) {
    cursor = addDays(cursor, -1);
  }
  while (true) {
    const k = format(cursor, "yyyy-MM-dd");
    if (!entries[k]) break;
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function longestStreak(entries: Record<string, Entry>): number {
  const keys = Object.keys(entries).sort();
  if (keys.length === 0) return 0;
  let best = 1;
  let run = 1;
  for (let i = 1; i < keys.length; i++) {
    const prev = parseISO(keys[i - 1]);
    const cur = parseISO(keys[i]);
    const diff = Math.round((cur.getTime() - prev.getTime()) / 86_400_000);
    if (diff === 1) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }
  return best;
}
