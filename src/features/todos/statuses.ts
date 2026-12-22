import type { TodoStatus } from "@/shared/types/todo"

/** In the order a task goes through them; also the order of board columns and of sorting. */
export const STATUSES: { value: TodoStatus; label: string; dot: string }[] = [
  { value: "not started", label: "Not started", dot: "bg-zinc-400" },
  { value: "pending", label: "Pending", dot: "bg-amber-500" },
  { value: "in-progress", label: "In progress", dot: "bg-blue-500" },
  { value: "completed", label: "Completed", dot: "bg-emerald-500" },
]

export const statusOf = (value: TodoStatus) => STATUSES.find((s) => s.value === value) ?? STATUSES[0]
export const statusOrder = (value: TodoStatus) => STATUSES.findIndex((s) => s.value === value)
