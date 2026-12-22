import { formatDay, isOverdue } from "@/lib/dates"
import type { Todo, TodoStatus } from "@/shared/types/todo"
import { Checkbox } from "@/shared/ui/checkbox"
import { Switch } from "@/shared/ui/switch"
import type { ColumnDef, RowData } from "@tanstack/react-table"
import { statusOrder } from "../../statuses"
import type { TodoPatch } from "../../api/todos.api"
import { DeadlinePicker } from "../cells/deadline-picker"
import { EditableText } from "../cells/editable-text"
import { StatusSelect } from "../cells/status-select"
import { TodoMenu } from "../cells/todo-menu"
import { SortHeader } from "./sort-header"

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TableMeta<TData extends RowData> {
    save: (id: number, patch: TodoPatch) => void
    onEdit: (todo: Todo) => void
    onDuplicate: (todo: Todo) => void
    onDelete: (todo: Todo) => void
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    label?: string
    className?: string
  }
}

export const columns: ColumnDef<Todo>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.title}`}
      />
    ),
    meta: { className: "sticky left-0 z-[1] w-10 min-w-10 pl-3" },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: SortHeader,
    cell: ({ row, table }) => (
      <EditableText
        value={row.original.title}
        label="Title"
        required
        className="font-medium"
        onSave={(title) => table.options.meta?.save(row.original.id, { title })}
      />
    ),
    meta: { label: "Title", className: "sticky left-10 z-[1] w-64 min-w-64 max-w-64" },
    sortingFn: "text",
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: SortHeader,
    cell: ({ row, table }) => (
      <StatusSelect
        value={row.original.status}
        onChange={(status) => table.options.meta?.save(row.original.id, { status })}
        className="w-36 px-2"
      />
    ),
    meta: { label: "Status", className: "w-40" },
    sortingFn: (a, b) => statusOrder(a.original.status) - statusOrder(b.original.status),
    filterFn: (row, _id, wanted: TodoStatus[]) => wanted.includes(row.original.status),
  },
  {
    id: "deadline",
    accessorFn: (todo) => todo.deadline || undefined, // tasks without a date always go last
    header: SortHeader,
    cell: ({ row, table }) => (
      <DeadlinePicker
        value={row.original.deadline}
        overdue={isOverdue(row.original)}
        onChange={(deadline) => table.options.meta?.save(row.original.id, { deadline })}
        className="w-32 px-2"
      />
    ),
    meta: { label: "Deadline", className: "w-36" },
    sortingFn: "basic",
    sortUndefined: "last",
    sortDescFirst: false,
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row, table }) => (
      <EditableText
        value={row.original.description}
        label="Description"
        placeholder="Add a description"
        onSave={(description) => table.options.meta?.save(row.original.id, { description })}
      />
    ),
    meta: { label: "Description", className: "min-w-48 max-w-80" },
    enableSorting: false,
  },
  {
    accessorKey: "completed",
    header: "Completed",
    cell: ({ row, table }) => (
      <Switch
        checked={row.original.completed}
        aria-label={`${row.original.title}: completed`}
        onCheckedChange={(on) => table.options.meta?.save(row.original.id, { status: on ? "completed" : "not started" })}
      />
    ),
    meta: { label: "Completed", className: "w-24" },
    enableSorting: false,
  },
  {
    accessorKey: "created_at",
    header: SortHeader,
    cell: ({ row }) => <span className="text-muted-foreground px-2">{formatDay(row.original.created_at)}</span>,
    meta: { label: "Created", className: "w-32" },
    sortingFn: "basic",
    sortDescFirst: false,
  },
  {
    id: "actions",
    cell: ({ row, table }) => {
      const { onEdit, onDuplicate, onDelete } = table.options.meta!
      return <TodoMenu todo={row.original} onEdit={onEdit} onDuplicate={onDuplicate} onDelete={onDelete} />
    },
    meta: { className: "w-12" },
    enableSorting: false,
    enableHiding: false,
  },
]
