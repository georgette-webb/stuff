import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Settings, Entry } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  onChange: (s: Settings) => void;
  entries: Record<string, Entry>;
  onImport: (entries: Record<string, Entry>) => void;
  onClear: () => void;
}

export function SettingsSheet({ open, onClose, settings, onChange, entries, onImport, onClear }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-ink-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center"
          onClick={onClose}
        >
          <motion.aside
            key="sheet"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md sm:m-4 rounded-t-3xl sm:rounded-3xl glass shadow-soft p-6"
          >
            <SettingsForm
              settings={settings}
              onChange={onChange}
              entries={entries}
              onImport={onImport}
              onClear={onClear}
              onClose={onClose}
            />
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SettingsForm({
  settings,
  onChange,
  entries,
  onImport,
  onClear,
  onClose,
}: {
  settings: Settings;
  onChange: (s: Settings) => void;
  entries: Record<string, Entry>;
  onImport: (entries: Record<string, Entry>) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(settings.name ?? "");

  function exportEntries() {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `daily-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Record<string, Entry>;
        onImport(parsed);
      } catch {
        alert("Couldn't read that file — make sure it's a Daily export.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-2xl text-ink-900 dark:text-white">Settings</h2>
        <button onClick={onClose} className="text-sm text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white">
          Done
        </button>
      </div>

      <label className="block text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mb-1.5">
        Your name
      </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value.slice(0, 24))}
        onBlur={() => onChange({ ...settings, name: name.trim() || undefined })}
        placeholder="So we can greet you"
        className="w-full bg-white/60 dark:bg-white/5 border border-ink-200/70 dark:border-white/10 rounded-xl px-3 py-2 outline-none mb-5"
      />

      <label className="block text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mb-1.5">
        Theme
      </label>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {(["system", "light", "dark"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onChange({ ...settings, theme: t })}
            className={`py-2 rounded-xl text-sm capitalize transition-colors ${
              settings.theme === t
                ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
                : "bg-white/60 dark:bg-white/5 text-ink-700 dark:text-ink-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <label className="block text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mb-1.5">
        Day starts at
      </label>
      <div className="grid grid-cols-4 gap-2 mb-2">
        {[0, 3, 4, 6].map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => onChange({ ...settings, dayStartHour: h })}
            className={`py-2 rounded-xl text-sm transition-colors ${
              settings.dayStartHour === h
                ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
                : "bg-white/60 dark:bg-white/5 text-ink-700 dark:text-ink-200"
            }`}
          >
            {h === 0 ? "Midnight" : `${h}am`}
          </button>
        ))}
      </div>
      <p className="mb-6 text-[11px] text-ink-500 dark:text-ink-400">
        Late-night entries before this time count for the previous day.
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={exportEntries}
          className="text-sm px-4 py-2 rounded-full bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10"
        >
          Export
        </button>
        <label className="text-sm px-4 py-2 rounded-full bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 cursor-pointer">
          Import
          <input
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleImport(f);
              e.target.value = "";
            }}
          />
        </label>
        <button
          onClick={() => {
            if (confirm("Erase every entry? This cannot be undone.")) onClear();
          }}
          className="text-sm px-4 py-2 rounded-full text-rose-500 hover:bg-rose-500/10"
        >
          Erase all
        </button>
      </div>

      <p className="text-[11px] text-ink-500 dark:text-ink-400 mt-4">
        Daily is private. Everything stays on this device unless you export it.
      </p>
    </>
  );
}
