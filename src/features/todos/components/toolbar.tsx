import type { Todo, TodoStatus } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import { Input } from "@/shared/ui/input"
import type { Table } from "@tanstack/react-table"
import { ArrowUpDown, Columns3, Eye, ListFilter, Search, Table2 } from "lucide-react"
import { STATUSES } from "../statuses"
import { StatusDot } from "./cells/status-select"

export type View = "table" | "board"

type Props = {
  table: Table<Todo>
  view: View
  onView: (view: View) => void
  isMobile: boolean
}

const SORTS = [
  { value: "none", label: "As added" },
  { value: "deadline:asc", label: "Deadline, nearest first" },
  { value: "deadline:desc", label: "Deadline, latest first" },
  { value: "status:asc", label: "Status" },
  { value: "title:asc", label: "Title, A to Z" },
]

const VIEWS = [
  { value: "table", label: "Table", icon: Table2 },
  { value: "board", label: "Board", icon: Columns3 },
] as const

export function Toolbar({ table, view, onView, isMobile }: Props) {
  const status = table.getColumn("status")
  const wanted = (status?.getFilterValue() as TodoStatus[] | undefined) ?? []
  const [sort] = table.getState().sorting
  const sortValue = sort ? `${sort.id}:${sort.desc ? "desc" : "asc"}` : "none"

  const toggleStatus = (value: TodoStatus) => {
    const next = wanted.includes(value) ? wanted.filter((s) => s !== value) : [...wanted, value]
    status?.setFilterValue(next.length ? next : undefined)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-64">
        <Search aria-hidden className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks"
          className="pl-9"
          value={table.getState().globalFilter ?? ""}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <ListFilter />
            Status{wanted.length > 0 && `: ${wanted.length}`}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {STATUSES.map(({ value, label }) => (
            <DropdownMenuCheckboxItem
              key={value}
              checked={wanted.includes(value)}
              onSelect={(e) => e.preventDefault()}
              onCheckedChange={() => toggleStatus(value)}
            >
              <StatusDot status={value} />
              {label}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem inset disabled={!wanted.length} onClick={() => status?.setFilterValue(undefined)}>
            Show all
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {(isMobile || view === "board") && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline"><ArrowUpDown /> Sort</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuRadioGroup
              value={sortValue}
              onValueChange={(value) => {
                const [id, direction] = value.split(":")
                table.setSorting(value === "none" ? [] : [{ id, desc: direction === "desc" }])
              }}
            >
              {SORTS.map(({ value, label }) => (
                <DropdownMenuRadioItem key={value} value={value}>{label}</DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {!isMobile && view === "table" && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline"><Eye /> Columns</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {table.getAllColumns().filter((column) => column.getCanHide()).map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onSelect={(e) => e.preventDefault()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.columnDef.meta?.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      <div role="group" aria-label="View" className="bg-muted ml-auto flex rounded-md p-0.5">
        {VIEWS.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant="ghost"
            size="sm"
            aria-pressed={view === value}
            aria-label={label}
            onClick={() => onView(value)}
            className="text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs"
          >
            <Icon />
            <span className="max-sm:hidden">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}
