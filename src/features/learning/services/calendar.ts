import { eachDayOfInterval, endOfMonth, endOfWeek, format, parseISO, startOfMonth, startOfWeek } from "date-fns";

const MONDAY = { weekStartsOn: 1 } as const;

export const dayKey = (date: Date) => format(date, "yyyy-MM-dd");

/** Every day shown for a month: full weeks, Monday first. */
export function monthGrid(month: Date): Date[] {
  return eachDayOfInterval({ start: startOfWeek(startOfMonth(month), MONDAY), end: endOfWeek(endOfMonth(month), MONDAY) });
}

/** Sessions keyed by the local day they start on, earliest first. */
export function sessionsByDay<T extends { startsAt: string }>(sessions: T[]): Map<string, T[]> {
  const days = new Map<string, T[]>();
  for (const s of [...sessions].sort((a, b) => a.startsAt.localeCompare(b.startsAt))) {
    const key = dayKey(parseISO(s.startsAt));
    days.set(key, [...(days.get(key) ?? []), s]);
  }
  return days;
}
