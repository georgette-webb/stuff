import { useMemo, useState } from "react";
import { addDays, format, parseISO } from "../lib/dates";
import { MOODS, type Entry, type MoodKey } from "../types";

interface Props {
  entries: Record<string, Entry>;
  todayIso: string;
  onSelect: (iso: string) => void;
  weeks?: number;
}

const moodIndex: Record<MoodKey, number> = {
  rough: 0, low: 1, okay: 2, good: 3, great: 4,
};

export function Heatmap({ entries, todayIso, onSelect, weeks = 18 }: Props) {
  const [hover, setHover] = useState<string | null>(null);

  const days = useMemo(() => {
    const today = parseISO(todayIso);
    // Align so the right-most column ends on today's weekday.
    const dayOfWeek = today.getDay(); // 0 Sun..6 Sat
    const totalDays = weeks * 7;
    const start = addDays(today, -(totalDays - 1 - (6 - dayOfWeek)));
    const list: string[] = [];
    for (let i = 0; i < totalDays; i++) {
      list.push(format(addDays(start, i), "yyyy-MM-dd"));
    }
    return list;
  }, [todayIso, weeks]);

  const cols: string[][] = [];
  for (let c = 0; c < weeks; c++) {
    cols.push(days.slice(c * 7, c * 7 + 7));
  }

  return (
    <div className="glass shadow-soft rounded-3xl p-4 sm:p-5">
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="font-serif text-xl text-ink-900 dark:text-white">Your year so far</h3>
        <p className="text-xs text-ink-500 dark:text-ink-400">
          {Object.keys(entries).length} {Object.keys(entries).length === 1 ? "day" : "days"} logged
        </p>
      </div>
      <div className="flex gap-[5px] overflow-x-auto no-scrollbar pb-1" role="grid" aria-label="Entry heatmap">
        {cols.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-[5px]">
            {col.map((iso) => {
              const e = entries[iso];
              const future = iso > todayIso;
              const today = iso === todayIso;
              const m = e ? MOODS[moodIndex[e.mood]] : null;
              const showTip = hover === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={future}
                  onClick={() => !future && onSelect(iso)}
                  onMouseEnter={() => setHover(iso)}
                  onMouseLeave={() => setHover((h) => (h === iso ? null : h))}
                  className={`relative size-3.5 sm:size-4 rounded-[5px] transition-transform ${
                    future
                      ? "bg-ink-200/40 dark:bg-white/[0.04] cursor-default"
                      : e
                      ? "shadow-sm hover:scale-110"
                      : "bg-ink-200/70 dark:bg-white/[0.06] hover:scale-110"
                  } ${today ? "ring-2 ring-ink-900/60 dark:ring-white/70 ring-offset-1 ring-offset-transparent" : ""}`}
                  style={
                    e && m
                      ? {
                          backgroundImage: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})`,
                        }
                      : undefined
                  }
                  aria-label={`${iso}${e ? ` — ${m?.label}` : " — no entry"}`}
                >
                  {showTip && (
                    <span className="absolute z-10 left-1/2 -top-9 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink-900 text-white text-[11px] px-2 py-1 dark:bg-white dark:text-ink-900 pointer-events-none">
                      {format(parseISO(iso), "MMM d")}
                      {e ? ` · ${MOODS[moodIndex[e.mood]].label}` : ""}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-ink-500 dark:text-ink-400">
        <span>Less</span>
        <div className="flex gap-1">
          <span className="size-3 rounded-[4px] bg-ink-200/70 dark:bg-white/[0.08]" />
          {MOODS.map((m) => (
            <span
              key={m.key}
              className="size-3 rounded-[4px]"
              style={{ backgroundImage: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})` }}
            />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
