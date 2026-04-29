export type MoodKey = "rough" | "low" | "okay" | "good" | "great";

export interface Mood {
  key: MoodKey;
  label: string;
  emoji: string;
  score: 1 | 2 | 3 | 4 | 5;
  gradient: [string, string];
}

export const MOODS: readonly Mood[] = [
  { key: "rough", label: "Rough",  emoji: "🌧️", score: 1, gradient: ["#94a3b8", "#475569"] },
  { key: "low",   label: "Low",    emoji: "🌫️", score: 2, gradient: ["#a5b4fc", "#6366f1"] },
  { key: "okay",  label: "Okay",   emoji: "🌤️", score: 3, gradient: ["#fcd34d", "#f59e0b"] },
  { key: "good",  label: "Good",   emoji: "🌞", score: 4, gradient: ["#fb923c", "#f472b6"] },
  { key: "great", label: "Great",  emoji: "✨", score: 5, gradient: ["#f472b6", "#a78bfa"] },
] as const;

export interface Entry {
  /** ISO date YYYY-MM-DD (the day the entry is for, in local time) */
  date: string;
  mood: MoodKey;
  /** Reflection text (max ~280 chars) */
  text: string;
  /** Optional gratitude line */
  gratitude?: string;
  /** Prompt id used that day */
  promptId: number;
  /** Created at ISO timestamp */
  createdAt: string;
  /** Last updated ISO timestamp */
  updatedAt: string;
}

export interface Settings {
  name?: string;
  theme: "system" | "light" | "dark";
  /** Hour (0-23) the day "rolls over" — defaults to 4am so a late-night entry counts for the prior day */
  dayStartHour: number;
}

export const DEFAULT_SETTINGS: Settings = {
  name: undefined,
  theme: "system",
  dayStartHour: 4,
};
