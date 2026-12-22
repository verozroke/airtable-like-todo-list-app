import { isOverdue } from "@/lib/dates"
import { cn } from "@/lib/utils"
import type { Todo } from "@/shared/types/todo"
import { Checkbox } from "@/shared/ui/checkbox"
import type { Table as TableInstance } from "@tanstack/react-table"
import type * as React from "react"
import { DeadlinePicker } from "../cells/deadline-picker"
import { StatusSelect } from "../cells/status-select"
import { TodoMenu } from "../cells/todo-menu"

type Props = {
  table: TableInstance<Todo>
  empty: React.ReactNode
  footer: React.ReactNode
}

/** The same rows on a phone: one block per task, everything reachable without scrolling sideways. */
export function TaskList({ table, empty, footer }: Props) {
  const rows = table.getRowModel().rows
  const { save, onEdit, onDuplicate, onDelete } = table.options.meta!
  return (
    <div className="rounded-md border">
      {rows.length === 0 && <div className="px-4 py-10 text-center text-sm">{empty}</div>}
      <ul className="divide-y">
        {rows.map((row) => {
          const todo = row.original
          return (
            <li key={row.id} className={cn("py-1 pr-1", row.getIsSelected() && "bg-muted")}>
              <div className="flex items-start">
                <label className="grid size-11 shrink-0 place-items-center">
                  <Checkbox
                    className="size-5"
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label={`Select ${todo.title}`}
                  />
                </label>
                <button type="button" onClick={() => onEdit(todo)} className="min-h-11 min-w-0 flex-1 py-3 text-left text-[15px] leading-5">
                  <span className={cn("font-medium break-words", todo.completed && "text-muted-foreground line-through")}>
                    {todo.title}
                  </span>
                  {todo.description && (
                    <span className="text-muted-foreground mt-1 line-clamp-2 text-sm">{todo.description}</span>
                  )}
                </button>
                <TodoMenu todo={todo} onEdit={onEdit} onDuplicate={onDuplicate} onDelete={onDelete} />
              </div>
              <div className="flex gap-1 pl-9">
                <StatusSelect value={todo.status} onChange={(status) => save(todo.id, { status })} className="px-2" />
                <DeadlinePicker
                  value={todo.deadline}
                  overdue={isOverdue(todo)}
                  onChange={(deadline) => save(todo.id, { deadline })}
                  className="px-2"
                />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="border-t p-1">{footer}</div>
    </div>
  )
}
