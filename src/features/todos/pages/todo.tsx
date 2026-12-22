import { isOverdue } from "@/lib/dates"
import { EmptyState } from "@/shared/components/empty-state"
import { useIsMobile } from "@/shared/hooks/use-mobile"
import type { Todo } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import { Skeleton } from "@/shared/ui/skeleton"
import {
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table"
import { ListTodo, Plus, RotateCw } from "lucide-react"
import * as React from "react"
import { useSearchParams } from "react-router-dom"
import { Board } from "../components/board/board"
import { BulkActions } from "../components/bulk-actions"
import { columns } from "../components/data-table/columns"
import { DataTable } from "../components/data-table/data-table"
import { TaskList } from "../components/data-table/task-list"
import { TodoDialog, type TodoDialogState } from "../components/todo-dialog"
import { Toolbar, type View } from "../components/toolbar"
import { useTodos } from "../hooks/use-todos"
import type { TodoPatch } from "../api/todos.api"
import { Input } from "@/shared/ui/input"

const NONE: Todo[] = []

function matchesSearch(row: Row<Todo>, _columnId: string, search: string) {
  const { title, description } = row.original
  return `${title}\n${description}`.toLowerCase().includes(search.trim().toLowerCase())
}

function summary(todos: Todo[]): string {
  const overdue = todos.filter(isOverdue).length
  const done = todos.filter((t) => t.completed).length
  return [
    `${todos.length} ${todos.length === 1 ? "task" : "tasks"}`,
    done && `${done} completed`,
    overdue && `${overdue} overdue`,
  ].filter(Boolean).join(", ")
}

type Props = {
  pageId: number
  dialog: TodoDialogState
  setDialog: (state: TodoDialogState) => void
}

/** Tasks of one page as a table (a list on phones) or as a board; both show the same rows. */
export function TodoView({ pageId, dialog, setDialog }: Props) {
  const { todos = NONE, isLoading, isError, refetch, create, update, duplicate, remove } = useTodos(pageId)
  const isMobile = useIsMobile()
  const [params, setParams] = useSearchParams()
  const view: View = params.get("view") === "board" ? "board" : "table"

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({ created_at: false })

  const save = (id: number, patch: TodoPatch) => void update([id], patch)
  const actions = {
    save,
    onEdit: (todo: Todo) => setDialog({ todo }),
    onDuplicate: (todo: Todo) => void duplicate(todo),
    onDelete: (todo: Todo) => {
      setRowSelection((selection) => ({ ...selection, [todo.id]: false }))
      void remove([todo])
    },
  }

  const table = useReactTable({
    data: todos,
    columns,
    getRowId: (todo) => String(todo.id),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: matchesSearch,
    getColumnCanGlobalFilter: (column) => column.id === "title", // one pass per row, see matchesSearch
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: { sorting, columnFilters, globalFilter, columnVisibility, rowSelection },
    meta: actions,
  })

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2" role="status" aria-label="Loading tasks">
        {[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-11 w-full" />)}
      </div>
    )
  }
  if (isError) {
    return (
      <EmptyState
        icon={RotateCw}
        title="Could not load the tasks"
        text="The server did not answer. Check the connection and try again."
        action={<Button onClick={() => void refetch()}>Try again</Button>}
      />
    )
  }

  const rows = table.getRowModel().rows
  const selected = table.getFilteredSelectedRowModel().rows.map((row) => row.original)
  const selectedIds = selected.map((t) => t.id)
  const filtered = columnFilters.length > 0 || globalFilter !== ""
  const clearFilters = () => {
    setColumnFilters([])
    setGlobalFilter("")
  }

  const footer = <QuickAdd onAdd={(title) => create({ title })} />
  const empty = (
    <div className="flex flex-col items-center gap-3">
      <p className="text-muted-foreground">No tasks match the search and filters.</p>
      <Button variant="outline" size="sm" onClick={clearFilters}>Clear filters</Button>
    </div>
  )

  return (
    <>
      <p className="text-muted-foreground -mt-3 text-sm" data-testid="summary">
        {summary(todos)}
        {filtered && `. Showing ${rows.length}`}
      </p>
      {todos.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No tasks on this page yet"
          text="Add the first one: a title is enough, the deadline and details can wait."
          action={<Button onClick={() => setDialog({ status: "not started" })}><Plus /> Add task</Button>}
        />
      ) : (
        <>
          <Toolbar
            table={table}
            view={view}
            isMobile={isMobile}
            onView={(next) => {
              setRowSelection({})
              setParams(next === "board" ? { view: "board" } : {}, { replace: true })
            }}
          />
          {view === "board" ? (
            <Board
              todos={rows.map((row) => row.original)}
              onAdd={(status) => setDialog({ status })}
              {...actions}
            />
          ) : (
            <div>
              {isMobile
                ? <TaskList table={table} empty={empty} footer={footer} />
                : <DataTable table={table} empty={empty} footer={footer} />}
              {selected.length > 0 && (
                <BulkActions
                  count={selected.length}
                  onStatus={(status) => void update(selectedIds, { status })}
                  onDeadline={(deadline) => void update(selectedIds, { deadline })}
                  onClear={() => setRowSelection({})}
                  onDelete={() => {
                    setRowSelection({})
                    void remove(selected)
                  }}
                />
              )}
            </div>
          )}
        </>
      )}
      <TodoDialog
        state={dialog}
        onClose={() => setDialog(null)}
        onSubmit={(draft, todo) => (todo ? update([todo.id], draft) : create(draft))}
      />
    </>
  )
}

/** Last line of the table: type a title, press Enter, type the next one. */
function QuickAdd({ onAdd }: { onAdd: (title: string) => Promise<boolean> }) {
  const [title, setTitle] = React.useState("")
  return (
    <form
      className="flex items-center gap-1"
      onSubmit={async (e) => {
        e.preventDefault()
        const value = title.trim()
        if (!value) return
        setTitle("")
        if (!(await onAdd(value))) setTitle(value)
      }}
    >
      <Input
        aria-label="New task"
        placeholder="New task, press Enter to add"
        value={title}
        autoComplete="off"
        onChange={(e) => setTitle(e.target.value)}
        className="border-0 shadow-none"
      />
      {title.trim() && <Button type="submit" size="sm">Add</Button>}
    </form>
  )
}
