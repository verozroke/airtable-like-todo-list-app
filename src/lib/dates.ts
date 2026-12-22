import { format, isSameYear, isToday, isTomorrow, isValid, isYesterday, parseISO, startOfToday } from "date-fns"

/** "2026-03-05" or an ISO timestamp to a local date; undefined when empty or malformed. */
export function toDate(value: string): Date | undefined {
  const date = value ? parseISO(value) : undefined
  return date && isValid(date) ? date : undefined
}

export const toIsoDay = (date: Date | undefined) => (date ? format(date, "yyyy-MM-dd") : "")

export function formatDay(value: string): string {
  const date = toDate(value)
  if (!date) return ""
  if (isToday(date)) return "Today"
  if (isTomorrow(date)) return "Tomorrow"
  if (isYesterday(date)) return "Yesterday"
  return format(date, isSameYear(date, new Date()) ? "d MMM" : "d MMM yyyy")
}

export function isOverdue(todo: { deadline: string; completed: boolean }): boolean {
  const date = toDate(todo.deadline)
  return !!date && !todo.completed && date < startOfToday()
}
