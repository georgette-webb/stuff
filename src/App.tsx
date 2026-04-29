import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "./components/Header";
import { TodayCard } from "./components/TodayCard";
import { StreakBadge } from "./components/StreakBadge";
import { Heatmap } from "./components/Heatmap";
import { EntryArchive } from "./components/EntryArchive";
import { ShareCardModal } from "./components/ShareCard";
import { SettingsSheet } from "./components/SettingsSheet";
import { usePersistentState } from "./lib/storage";
import { todayKey, prettyDate } from "./lib/dates";
import { promptForDate } from "./lib/prompts";
import { currentStreak, longestStreak } from "./lib/streak";
import { useThemeEffect } from "./lib/theme";
import { greetingFor, microCopyFor } from "./lib/greeting";
import { DEFAULT_SETTINGS, type Entry, type Settings } from "./types";

export default function App() {
  const [settings, setSettings] = usePersistentState<Settings>("settings", DEFAULT_SETTINGS);
  const [entries, setEntries] = usePersistentState<Record<string, Entry>>("entries", {});
  const [openArchiveIso, setOpenArchiveIso] = useState<string | null>(null);
  const [shareIso, setShareIso] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useThemeEffect(settings.theme);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onFocus = () => setNow(new Date());
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, []);

  const todayIso = todayKey(settings.dayStartHour);
  const today = entries[todayIso];
  const prompt = useMemo(() => promptForDate(todayIso), [todayIso]);

  const streak = currentStreak(entries, todayIso);
  const best = longestStreak(entries);
  const totalEntries = Object.keys(entries).length;

  function saveEntry(e: Entry) {
    setEntries((prev) => ({ ...prev, [e.date]: e }));
  }
  function deleteEntry(iso: string) {
    setEntries((prev) => {
      const next = { ...prev };
      delete next[iso];
      return next;
    });
    if (openArchiveIso === iso) setOpenArchiveIso(null);
  }
  function importEntries(parsed: Record<string, Entry>) {
    setEntries((prev) => ({ ...prev, ...parsed }));
  }
  function clearAll() {
    setEntries({});
    setOpenArchiveIso(null);
  }
  function cycleTheme() {
    const order: Array<Settings["theme"]> = ["system", "light", "dark"];
    const next = order[(order.indexOf(settings.theme) + 1) % order.length];
    setSettings({ ...settings, theme: next });
  }
  function selectFromHeatmap(iso: string) {
    if (entries[iso]) {
      setOpenArchiveIso(iso);
      requestAnimationFrame(() => {
        document.getElementById("archive")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  const shareEntry = shareIso ? entries[shareIso] : null;

  return (
    <div className="relative min-h-svh">
      <div className="aurora" aria-hidden>
        <div className="blob3" />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-2xl px-4 sm:px-6 pb-32">
        <Header
          theme={settings.theme}
          onToggleTheme={cycleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <motion.p
          key={microCopyFor(now)}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-ink-500 dark:text-ink-400 mb-3"
        >
          {microCopyFor(now)}
        </motion.p>

        <TodayCard
          key={todayIso}
          todayIso={todayIso}
          prettyToday={prettyDate(todayIso)}
          prompt={prompt.text}
          promptId={prompt.id}
          greeting={greetingFor(now, settings.name)}
          existing={today}
          onSave={saveEntry}
          onShare={() => setShareIso(todayIso)}
        />

        <section className="mt-6">
          <StreakBadge current={streak} longest={best} totalEntries={totalEntries} />
        </section>

        <section className="mt-6">
          <Heatmap entries={entries} todayIso={todayIso} onSelect={selectFromHeatmap} />
        </section>

        <section id="archive" className="mt-6 scroll-mt-6">
          <EntryArchive
            entries={entries}
            onOpen={(iso) => setOpenArchiveIso(iso || null)}
            onDelete={deleteEntry}
            selectedIso={openArchiveIso}
          />
        </section>

        <footer className="mt-12 text-center text-xs text-ink-500 dark:text-ink-400">
          <p>
            Made with <span className="text-rose-glow">♥</span> for slowing down.
          </p>
          <p className="mt-1 opacity-70">All data lives on this device.</p>
        </footer>
      </main>

      <AnimatePresence>
        {shareEntry && (
          <ShareCardModal
            key="share"
            entry={shareEntry}
            streak={streak}
            onClose={() => setShareIso(null)}
          />
        )}
      </AnimatePresence>

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onChange={setSettings}
        entries={entries}
        onImport={importEntries}
        onClear={clearAll}
      />
    </div>
  );
}
