import { format, parseISO, subHours, addDays, differenceInCalendarDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from "date-fns";

/** Returns the "logical" date string (YYYY-MM-DD) for a given Date, applying a day-start hour offset. */
export function dayKey(d: Date, dayStartHour: number): string {
  const adjusted = subHours(d, dayStartHour);
  return format(adjusted, "yyyy-MM-dd");
}

export function todayKey(dayStartHour: number): string {
  return dayKey(new Date(), dayStartHour);
}

export function prettyDate(iso: string): string {
  return format(parseISO(iso), "EEEE, MMMM d");
}

export function shortDate(iso: string): string {
  return format(parseISO(iso), "MMM d");
}

export function monthLabel(d: Date): string {
  return format(d, "MMMM yyyy");
}

export function calendarRange(month: Date) {
  const first = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
  const last = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
  const days: Date[] = [];
  let cursor = first;
  while (cursor <= last) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return days;
}

export function daysBetween(a: string, b: string): number {
  return differenceInCalendarDays(parseISO(b), parseISO(a));
}

export { addDays, parseISO, format };
