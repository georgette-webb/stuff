export function greetingFor(now: Date, name?: string): string {
  const h = now.getHours();
  const who = name ? `, ${name}` : "";
  if (h < 5)  return `Still up${who}?`;
  if (h < 12) return `Good morning${who}.`;
  if (h < 17) return `Good afternoon${who}.`;
  if (h < 21) return `Good evening${who}.`;
  return `Hey${who}, winding down?`;
}

export function microCopyFor(now: Date): string {
  const h = now.getHours();
  if (h < 5) return "A line before sleep counts for today.";
  if (h < 12) return "Set the tone for your day in 60 seconds.";
  if (h < 17) return "Take a breath. How's it going?";
  if (h < 21) return "How did today actually feel?";
  return "Close out the day with one true sentence.";
}
