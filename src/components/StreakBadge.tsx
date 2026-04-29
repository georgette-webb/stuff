import { motion } from "framer-motion";

interface Props {
  current: number;
  longest: number;
  totalEntries: number;
}

export function StreakBadge({ current, longest, totalEntries }: Props) {
  const flameStrength = Math.min(1, current / 14);
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      <Stat
        label="Streak"
        value={current}
        suffix={current === 1 ? "day" : "days"}
        accent
        icon={
          <motion.span
            animate={{
              y: [0, -2, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: `saturate(${1 + flameStrength})` }}
            className="inline-block"
            aria-hidden
          >
            🔥
          </motion.span>
        }
      />
      <Stat label="Best" value={longest} suffix={longest === 1 ? "day" : "days"} icon={<span aria-hidden>🏆</span>} />
      <Stat label="Total" value={totalEntries} suffix={totalEntries === 1 ? "entry" : "entries"} icon={<span aria-hidden>📓</span>} />
    </div>
  );
}

function Stat({
  label,
  value,
  suffix,
  icon,
  accent,
}: {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={`glass shadow-soft rounded-2xl px-3 py-3 sm:px-4 sm:py-4 ${
        accent ? "ring-1 ring-orange-glow/40" : ""
      }`}
    >
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="font-serif text-3xl sm:text-4xl text-ink-900 dark:text-white tabular-nums">
          {value}
        </span>
        <span className="text-xs text-ink-500 dark:text-ink-400">{suffix}</span>
      </div>
    </div>
  );
}
