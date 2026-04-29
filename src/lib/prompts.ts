/**
 * A library of reflection prompts. Picked deterministically by date so
 * everyone with the same calendar day sees the same prompt — making
 * shared cards feel like a daily ritual.
 */
export const PROMPTS: readonly string[] = [
  "What's one small thing that made today feel like yours?",
  "Who or what gave you energy today?",
  "What's something you noticed that you usually miss?",
  "If today had a soundtrack, what's the opening track?",
  "What did you almost not do — but you did?",
  "What's something you're quietly proud of right now?",
  "What surprised you today?",
  "What did your body want to tell you today?",
  "Who deserves a thank-you you haven't sent?",
  "What did you let go of today, even a little?",
  "What's one thing that felt heavier than it should have?",
  "Where did you feel most like yourself today?",
  "What's worth remembering from today in 5 years?",
  "What's a thought you keep coming back to?",
  "What would make tomorrow 1% better?",
  "What did you create, even if no one saw it?",
  "What did you learn about someone you love?",
  "When did time disappear today?",
  "What's the bravest thing you did today, however small?",
  "What's a feeling you've been avoiding naming?",
  "What part of your day felt like a gift?",
  "What did you say no to — and how did it feel?",
  "What's one tiny ritual that helped today?",
  "If you could replay one moment, which one?",
  "What did you forgive yourself for today?",
  "What's something true that you don't usually admit?",
  "Where did you feel rushed? Where did you feel slow?",
  "What's the kindest thing you witnessed today?",
  "What's a question you're sitting with?",
  "What did you do for future-you today?",
  "What would the version of you from a year ago be proud of?",
];

/** Hash a YYYY-MM-DD string to a stable integer. */
function hashDate(iso: string): number {
  let h = 2166136261;
  for (let i = 0; i < iso.length; i++) {
    h ^= iso.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function promptForDate(iso: string): { id: number; text: string } {
  const id = hashDate(iso) % PROMPTS.length;
  return { id, text: PROMPTS[id] };
}
