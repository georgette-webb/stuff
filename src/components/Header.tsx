import { motion } from "framer-motion";

interface Props {
  theme: "system" | "light" | "dark";
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

export function Header({ theme, onToggleTheme, onOpenSettings }: Props) {
  return (
    <header className="flex items-center justify-between py-4 sm:py-6">
      <div className="flex items-center gap-2.5">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="size-9 rounded-2xl shadow-soft flex items-center justify-center"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--color-orange-glow), var(--color-rose-glow), var(--color-violet-glow))",
          }}
        >
          <Logo />
        </motion.div>
        <div>
          <h1 className="font-serif text-lg leading-none text-ink-900 dark:text-white">Daily</h1>
          <p className="text-[11px] text-ink-500 dark:text-ink-400 mt-0.5">your 60-second check-in</p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <IconButton onClick={onToggleTheme} label={`Theme: ${theme}`}>
          {theme === "dark" ? <Sun /> : theme === "light" ? <Moon /> : <Auto />}
        </IconButton>
        <IconButton onClick={onOpenSettings} label="Settings">
          <Cog />
        </IconButton>
      </div>
    </header>
  );
}

function IconButton({ onClick, children, label }: { onClick: () => void; children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="size-10 rounded-full inline-flex items-center justify-center text-ink-700 dark:text-ink-200 hover:bg-ink-100/80 dark:hover:bg-white/5 transition-colors"
    >
      {children}
    </button>
  );
}

function Logo() {
  return (
    <svg width="20" height="20" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="28" r="10" fill="white" />
      <path d="M14 50 Q32 38 50 50 L50 56 Q32 44 14 56 Z" fill="white" fillOpacity="0.95" />
    </svg>
  );
}

function Sun() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
function Moon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
function Auto() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M12 3a9 9 0 0 1 0 18" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
function Cog() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
