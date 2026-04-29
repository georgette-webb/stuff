import { forwardRef, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPng } from "html-to-image";
import { MOODS, type Entry } from "../types";
import { prettyDate } from "../lib/dates";

interface Props {
  entry: Entry;
  streak: number;
  onClose: () => void;
}

export function ShareCardModal({ entry, streak, onClose }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<"download" | "copy" | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function render(): Promise<string | null> {
    if (!cardRef.current) return null;
    return await toPng(cardRef.current, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: "transparent",
    });
  }

  async function handleDownload() {
    setBusy(true);
    try {
      const dataUrl = await render();
      if (!dataUrl) return;
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `daily-${entry.date}.png`;
      a.click();
      setCopied("download");
      setTimeout(() => setCopied(null), 1500);
    } finally {
      setBusy(false);
    }
  }

  async function handleCopy() {
    setBusy(true);
    try {
      const dataUrl = await render();
      if (!dataUrl) return;
      const blob = await (await fetch(dataUrl)).blob();
      if (navigator.clipboard && "write" in navigator.clipboard) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setCopied("copy");
        setTimeout(() => setCopied(null), 1500);
      } else {
        // fallback to share api
        if (navigator.share) {
          await navigator.share({
            files: [new File([blob], `daily-${entry.date}.png`, { type: "image/png" })],
            title: "Daily",
            text: "My check-in for today.",
          });
        }
      }
    } catch {
      // user cancelled or unsupported — silent
    } finally {
      setBusy(false);
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-md w-full"
        >
          <ShareCard ref={cardRef} entry={entry} streak={streak} />
          <div className="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={busy}
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-white text-ink-900 shadow-lg hover:translate-y-[-1px] transition-transform disabled:opacity-60"
            >
              {copied === "download" ? "Saved ✓" : "Download PNG"}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              disabled={busy}
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-60"
            >
              {copied === "copy" ? "Copied ✓" : "Copy image"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full text-sm text-white/80 hover:text-white"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const ShareCard = forwardRef<HTMLDivElement, { entry: Entry; streak: number }>(
  ({ entry, streak }, ref) => {
    const m = MOODS.find((x) => x.key === entry.mood)!;
    return (
      <div
        ref={ref}
        className="relative rounded-[28px] overflow-hidden p-8 text-white"
        style={{
          aspectRatio: "4 / 5",
          backgroundImage: `linear-gradient(160deg, ${m.gradient[0]} 0%, ${m.gradient[1]} 100%)`,
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        }}
      >
        {/* Soft inner glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(120% 60% at 50% 0%, rgba(255,255,255,0.25), transparent 60%), radial-gradient(80% 60% at 100% 100%, rgba(0,0,0,0.18), transparent 60%)",
          }}
        />
        <div className="relative flex flex-col h-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Logo />
              <span className="font-semibold tracking-tight">Daily</span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.18em] opacity-90">
              {prettyDate(entry.date)}
            </span>
          </div>

          <div className="mt-8 flex-1">
            <div className="flex items-center gap-2 text-sm opacity-95">
              <span className="text-2xl leading-none">{m.emoji}</span>
              <span className="font-medium">{m.label}</span>
            </div>
            <p
              className="mt-3 leading-snug"
              style={{
                fontFamily: 'Fraunces, ui-serif, Georgia, serif',
                fontSize: entry.text.length > 140 ? 26 : 32,
                fontWeight: 500,
                lineHeight: 1.15,
              }}
            >
              {smartTruncate(entry.text, 220)}
            </p>
            {entry.gratitude && (
              <p className="mt-5 text-sm opacity-90">
                <span className="uppercase tracking-[0.18em] text-[10px] mr-2 opacity-80">
                  Grateful for
                </span>
                {entry.gratitude}
              </p>
            )}
          </div>

          <div className="flex items-end justify-between">
            <div className="text-xs opacity-90">
              <div className="flex items-center gap-1.5">
                <span>🔥</span>
                <span>
                  {streak} day{streak === 1 ? "" : "s"} streak
                </span>
              </div>
            </div>
            <div className="text-[11px] opacity-80">daily.app</div>
          </div>
        </div>
      </div>
    );
  }
);

function smartTruncate(s: string, max: number) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut) + "…";
}

function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="14" fill="rgba(255,255,255,0.18)" />
      <circle cx="32" cy="28" r="10" fill="white" />
      <path d="M14 50 Q32 38 50 50 L50 56 Q32 44 14 56 Z" fill="white" fillOpacity="0.95" />
    </svg>
  );
}
