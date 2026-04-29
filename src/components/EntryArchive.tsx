import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOODS, type Entry } from "../types";
import { prettyDate } from "../lib/dates";

interface Props {
  entries: Record<string, Entry>;
  onOpen: (iso: string) => void;
  onDelete: (iso: string) => void;
  selectedIso: string | null;
}

export function EntryArchive({ entries, onOpen, onDelete, selectedIso }: Props) {
  const [filter, setFilter] = useState<"" | "rough" | "low" | "okay" | "good" | "great">("");
  const sorted = useMemo(() => {
    return Object.values(entries)
      .filter((e) => !filter || e.mood === filter)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [entries, filter]);

  if (Object.keys(entries).length === 0) {
    return (
      <div className="glass shadow-soft rounded-3xl p-8 text-center">
        <div className="text-4xl mb-2">🌱</div>
        <p className="font-serif text-xl text-ink-900 dark:text-white">Your archive starts today</p>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
          Each day you check in, a new card lands here.
        </p>
      </div>
    );
  }

  return (
    <div className="glass shadow-soft rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
        <h3 className="font-serif text-xl text-ink-900 dark:text-white">Archive</h3>
        <div className="flex gap-1 overflow-x-auto no-scrollbar -mx-1 px-1">
          <FilterChip active={filter === ""} onClick={() => setFilter("")} label="All" />
          {MOODS.map((m) => (
            <FilterChip
              key={m.key}
              active={filter === m.key}
              onClick={() => setFilter(filter === m.key ? "" : m.key)}
              label={m.label}
              emoji={m.emoji}
            />
          ))}
        </div>
      </div>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {sorted.map((e) => {
            const m = MOODS.find((x) => x.key === e.mood)!;
            const open = selectedIso === e.date;
            return (
              <motion.li
                key={e.date}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl overflow-hidden bg-white/40 dark:bg-white/[0.03] border border-white/40 dark:border-white/5"
              >
                <button
                  type="button"
                  onClick={() => onOpen(open ? "" : e.date)}
                  className="w-full text-left p-3 sm:p-4 flex items-start gap-3 hover:bg-white/30 dark:hover:bg-white/[0.03] transition-colors"
                >
                  <div
                    className="shrink-0 size-9 rounded-xl flex items-center justify-center text-lg"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})`,
                    }}
                    aria-hidden
                  >
                    <span>{m.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                        {prettyDate(e.date)}
                      </p>
                      <p className="text-[11px] text-ink-400 dark:text-ink-500">{m.label}</p>
                    </div>
                    <p className="mt-1 text-ink-800 dark:text-ink-100 line-clamp-2 font-serif">
                      {e.text}
                    </p>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-white/40 dark:border-white/5"
                    >
                      <div className="p-4 sm:p-5">
                        {e.gratitude && (
                          <p className="text-sm text-ink-600 dark:text-ink-300 mb-3">
                            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mr-2">
                              Grateful for
                            </span>
                            {e.gratitude}
                          </p>
                        )}
                        <p className="font-serif text-lg leading-relaxed text-ink-900 dark:text-white whitespace-pre-wrap">
                          {e.text}
                        </p>
                        <div className="mt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              if (confirm("Delete this entry? This can't be undone.")) onDelete(e.date);
                            }}
                            className="text-xs text-rose-500 hover:text-rose-400 px-3 py-1.5 rounded-full hover:bg-rose-500/10"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  emoji,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  emoji?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
        active
          ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
          : "bg-ink-100/80 dark:bg-white/5 text-ink-700 dark:text-ink-200 hover:bg-ink-200/80 dark:hover:bg-white/10"
      }`}
    >
      {emoji ? `${emoji} ` : ""}
      {label}
    </button>
  );
}
