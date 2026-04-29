import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MOODS, type Entry, type MoodKey } from "../types";
import { MoodPicker } from "./MoodPicker";

interface Props {
  todayIso: string;
  prettyToday: string;
  prompt: string;
  promptId: number;
  greeting: string;
  existing?: Entry;
  onSave: (e: Entry) => void;
  onShare: () => void;
}

const MAX_TEXT = 280;
const MAX_GRATITUDE = 80;

export function TodayCard({ todayIso, prettyToday, prompt, promptId, greeting, existing, onSave, onShare }: Props) {
  const [mood, setMood] = useState<MoodKey | null>(existing?.mood ?? null);
  const [text, setText] = useState(existing?.text ?? "");
  const [gratitude, setGratitude] = useState(existing?.gratitude ?? "");
  const [editing, setEditing] = useState(!existing);
  const [justSaved, setJustSaved] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // auto-grow textarea
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 220) + "px";
  }, [text, editing]);

  const canSave = mood !== null && text.trim().length > 0;
  const moodMeta = mood ? MOODS.find((m) => m.key === mood)! : null;

  function handleSave() {
    if (!canSave || !mood) return;
    const now = new Date().toISOString();
    onSave({
      date: todayIso,
      mood,
      text: text.trim(),
      gratitude: gratitude.trim() || undefined,
      promptId,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });
    setJustSaved(true);
    setEditing(false);
    setTimeout(() => setJustSaved(false), 1800);
  }

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass shadow-soft rounded-3xl p-5 sm:p-7 relative overflow-hidden"
    >
      {/* gradient accent strip when saved */}
      {moodMeta && !editing && (
        <div
          className="absolute inset-x-0 top-0 h-1.5 opacity-90"
          style={{
            backgroundImage: `linear-gradient(90deg, ${moodMeta.gradient[0]}, ${moodMeta.gradient[1]})`,
          }}
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
            {prettyToday}
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl leading-[1.05] text-ink-900 dark:text-white">
            {greeting}
          </h1>
        </div>
        {existing && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-xs font-medium text-ink-600 dark:text-ink-300 px-3 py-1.5 rounded-full bg-ink-100/80 dark:bg-white/5 hover:bg-ink-200/80 dark:hover:bg-white/10 transition-colors"
          >
            Edit
          </button>
        )}
      </div>

      <div className="mt-5 sm:mt-6 rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-white/60 to-white/30 dark:from-white/[0.04] dark:to-white/[0.02] border border-white/40 dark:border-white/5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
          Today's prompt
        </p>
        <p className="mt-1.5 font-serif text-xl sm:text-2xl text-ink-900 dark:text-white leading-snug">
          {prompt}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {editing ? (
          <motion.div
            key="editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mb-2">
              How does today feel?
            </p>
            <MoodPicker value={mood} onChange={setMood} />

            <div className="mt-5">
              <label className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
                In a sentence or two
              </label>
              <textarea
                ref={textRef}
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, MAX_TEXT))}
                placeholder="Start typing…"
                rows={2}
                className="mt-2 w-full bg-transparent outline-none text-lg sm:text-xl leading-relaxed placeholder:text-ink-400 dark:placeholder:text-ink-500"
              />
              <div className="flex justify-end text-[11px] text-ink-400 dark:text-ink-500 tabular-nums">
                {text.length}/{MAX_TEXT}
              </div>
            </div>

            <div className="mt-3">
              <label className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400">
                One thing you're grateful for <span className="normal-case tracking-normal text-ink-400">(optional)</span>
              </label>
              <input
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value.slice(0, MAX_GRATITUDE))}
                placeholder="A warm coffee. A text from Mom."
                className="mt-2 w-full bg-transparent outline-none border-b border-ink-200/70 dark:border-white/10 pb-1.5 placeholder:text-ink-400 dark:placeholder:text-ink-500"
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <p className="text-xs text-ink-500 dark:text-ink-400">
                Saved on this device. Private by default.
              </p>
              <motion.button
                type="button"
                disabled={!canSave}
                onClick={handleSave}
                whileTap={{ scale: 0.96 }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  canSave
                    ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900 shadow-lg shadow-ink-900/20 hover:translate-y-[-1px]"
                    : "bg-ink-200/70 text-ink-400 dark:bg-white/[0.06] dark:text-ink-500 cursor-not-allowed"
                }`}
              >
                {existing ? "Update entry" : "Save today"}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="display"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            <div className="flex items-center gap-2.5 mb-3">
              {moodMeta && (
                <div
                  className="px-3 py-1 rounded-full text-xs font-medium text-white inline-flex items-center gap-1.5"
                  style={{ backgroundImage: `linear-gradient(135deg, ${moodMeta.gradient[0]}, ${moodMeta.gradient[1]})` }}
                >
                  <span className="text-base leading-none">{moodMeta.emoji}</span>
                  {moodMeta.label}
                </div>
              )}
              {justSaved && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-emerald-600 dark:text-emerald-300"
                >
                  Saved ✓
                </motion.span>
              )}
            </div>
            <p className="font-serif text-2xl sm:text-3xl leading-snug text-ink-900 dark:text-white whitespace-pre-wrap">
              {existing?.text || text}
            </p>
            {(existing?.gratitude || gratitude) && (
              <p className="mt-4 text-sm text-ink-600 dark:text-ink-300">
                <span className="text-[11px] uppercase tracking-[0.18em] text-ink-500 dark:text-ink-400 mr-2">
                  Grateful for
                </span>
                {existing?.gratitude || gratitude}
              </p>
            )}
            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={onShare}
                className="px-4 py-2 rounded-full text-sm font-medium bg-ink-100/80 dark:bg-white/5 hover:bg-ink-200/80 dark:hover:bg-white/10 transition-colors inline-flex items-center gap-2"
              >
                <ShareIcon /> Share card
              </button>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="px-4 py-2 rounded-full text-sm font-medium text-ink-700 dark:text-ink-200 hover:bg-ink-100/80 dark:hover:bg-white/5 transition-colors"
              >
                Edit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function ShareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}
