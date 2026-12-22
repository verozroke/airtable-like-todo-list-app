import { Button } from "@/shared/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Spinner } from "@/shared/ui/spinner"
import { Textarea } from "@/shared/ui/textarea"
import type { Todo, TodoStatus } from "@/shared/types/todo"
import * as React from "react"
import type { TodoDraft } from "../hooks/use-todos"
import { DeadlinePicker } from "./cells/deadline-picker"
import { StatusSelect } from "./cells/status-select"

/** Either an existing task or the status a new one starts with. */
export type TodoDialogState = { todo: Todo } | { status: TodoStatus } | null

type Props = {
  state: TodoDialogState
  onClose: () => void
  /** Resolves to false when saving failed; the dialog then stays open. */
  onSubmit: (draft: TodoDraft, todo?: Todo) => Promise<boolean>
}

export function TodoDialog({ state, onClose, onSubmit }: Props) {
  const todo = state && "todo" in state ? state.todo : undefined
  return (
    <Dialog open={state !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{todo ? "Edit task" : "Add task"}</DialogTitle>
          <DialogDescription>
            {todo ? "Changes are visible in the table and on the board." : "Only the title is required."}
          </DialogDescription>
        </DialogHeader>
        {state && (
          <TodoForm
            initial={todo ?? { title: "", description: "", deadline: "", status: "status" in state ? state.status : "not started" }}
            submitLabel={todo ? "Save" : "Add task"}
            onClose={onClose}
            onSubmit={(draft) => onSubmit(draft, todo)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

type FormProps = {
  initial: Pick<Todo, "title" | "description" | "deadline" | "status">
  submitLabel: string
  onClose: () => void
  onSubmit: (draft: TodoDraft) => Promise<boolean>
}

function TodoForm({ initial, submitLabel, onClose, onSubmit }: FormProps) {
  const [title, setTitle] = React.useState(initial.title)
  const [description, setDescription] = React.useState(initial.description)
  const [deadline, setDeadline] = React.useState(initial.deadline)
  const [status, setStatus] = React.useState(initial.status)
  const [saving, setSaving] = React.useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || saving) return
    setSaving(true)
    const saved = await onSubmit({ title: title.trim(), description: description.trim(), deadline, status })
    setSaving(false)
    if (saved) onClose()
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="task-title">Title</Label>
        <Input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          autoComplete="off"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="task-status">Status</Label>
          <StatusSelect id="task-status" variant="outline" value={status} onChange={setStatus} className="h-9 w-full" />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="task-deadline">Deadline</Label>
          <DeadlinePicker id="task-deadline" variant="outline" value={deadline} onChange={setDeadline} className="h-9 w-full" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="task-description">Description</Label>
        <Textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Details, links, agreements"
          className="min-h-24"
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={!title.trim() || saving}>
          {saving && <Spinner />}
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
