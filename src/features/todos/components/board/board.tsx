import { isOverdue } from "@/lib/dates"
import { cn } from "@/lib/utils"
import type { Todo, TodoStatus } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import { Plus } from "lucide-react"
import * as React from "react"
import type { TodoPatch } from "../../api/todos.api"
import { STATUSES } from "../../statuses"
import { DeadlinePicker } from "../cells/deadline-picker"
import { StatusDot, StatusSelect } from "../cells/status-select"
import { TodoMenu } from "../cells/todo-menu"

type Props = {
  todos: Todo[]
  save: (id: number, patch: TodoPatch) => void
  onAdd: (status: TodoStatus) => void
  onEdit: (todo: Todo) => void
  onDuplicate: (todo: Todo) => void
  onDelete: (todo: Todo) => void
}

/** Tasks by status. Drag a card with a mouse, or change its status on the card itself. */
export function Board({ todos, save, onAdd, onEdit, onDuplicate, onDelete }: Props) {
  const [dragged, setDragged] = React.useState<Todo | null>(null)
  const [over, setOver] = React.useState<TodoStatus | null>(null)

  const drop = (status: TodoStatus) => {
    if (dragged && dragged.status !== status) save(dragged.id, { status })
    setDragged(null)
    setOver(null)
  }

  return (
    <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 md:mx-0 md:snap-none md:px-0">
      {STATUSES.map(({ value, label }) => {
        const cards = todos.filter((t) => t.status === value)
        return (
          <section
            key={value}
            aria-label={label}
            onDragOver={(e) => {
              e.preventDefault()
              setOver(value)
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(null)
            }}
            onDrop={(e) => {
              e.preventDefault()
              drop(value)
            }}
            className={cn(
              "bg-muted flex w-[82%] shrink-0 snap-start flex-col gap-2 rounded-lg p-2 sm:w-72 xl:w-auto xl:min-w-0 xl:flex-1",
              over === value && dragged && dragged.status !== value && "ring-ring ring-2",
            )}
          >
            <header className="flex items-center gap-2 pl-1 text-sm font-medium">
              <StatusDot status={value} />
              {label}
              <span className="text-muted-foreground font-normal">{cards.length}</span>
              <Button variant="ghost" size="icon-sm" className="ml-auto" aria-label={`Add task: ${label}`} onClick={() => onAdd(value)}>
                <Plus />
              </Button>
            </header>
            {cards.map((todo) => (
              <article
                key={todo.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer?.setData("text/plain", todo.title)
                  setDragged(todo)
                }}
                onDragEnd={() => {
                  setDragged(null)
                  setOver(null)
                }}
                className={cn("bg-card rounded-md border p-1 shadow-xs md:cursor-grab", dragged?.id === todo.id && "opacity-50")}
              >
                <div className="flex items-start">
                  <button type="button" onClick={() => onEdit(todo)} className="min-w-0 flex-1 px-2 py-1.5 text-left text-sm max-md:min-h-11 max-md:py-3">
                    <span className="font-medium break-words">{todo.title}</span>
                    {todo.description && (
                      <span className="text-muted-foreground mt-1 line-clamp-2">{todo.description}</span>
                    )}
                  </button>
                  <TodoMenu todo={todo} onEdit={onEdit} onDuplicate={onDuplicate} onDelete={onDelete} />
                </div>
                <div className="flex flex-wrap">
                  <StatusSelect value={todo.status} onChange={(status) => save(todo.id, { status })} className="px-2 text-xs" />
                  <DeadlinePicker
                    value={todo.deadline}
                    overdue={isOverdue(todo)}
                    onChange={(deadline) => save(todo.id, { deadline })}
                    className="px-2 text-xs"
                  />
                </div>
              </article>
            ))}
            {cards.length === 0 && <p className="text-muted-foreground px-2 py-6 text-center text-sm">No tasks here</p>}
          </section>
        )
      })}
    </div>
  )
}
