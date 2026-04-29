import { motion } from "framer-motion";
import { MOODS, type MoodKey } from "../types";

interface Props {
  value: MoodKey | null;
  onChange: (m: MoodKey) => void;
}

export function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 sm:gap-3 overflow-x-auto no-scrollbar -mx-1 px-1 py-1">
      {MOODS.map((m) => {
        const selected = value === m.key;
        return (
          <motion.button
            key={m.key}
            type="button"
            onClick={() => onChange(m.key)}
            whileTap={{ scale: 0.94 }}
            whileHover={{ y: -2 }}
            className={`relative shrink-0 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 text-left min-w-[88px] transition-colors duration-200 ${
              selected
                ? "text-white"
                : "bg-white/70 dark:bg-ink-800/60 text-ink-700 dark:text-ink-200 border border-ink-200/70 dark:border-white/5"
            }`}
            style={
              selected
                ? {
                    backgroundImage: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})`,
                    boxShadow: `0 8px 22px -8px ${m.gradient[1]}66`,
                  }
                : undefined
            }
            aria-pressed={selected}
            aria-label={`Mood: ${m.label}`}
          >
            <div className="text-2xl leading-none mb-1.5">{m.emoji}</div>
            <div className="text-xs font-medium uppercase tracking-wider opacity-90">
              {m.label}
            </div>
            {selected && (
              <motion.div
                layoutId="mood-ring"
                className="absolute inset-0 rounded-2xl ring-2 ring-white/40 pointer-events-none"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
