import type { Todo } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import type { Column } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"

/** Column title that cycles through ascending, descending and the original order. */
export function SortHeader({ column }: { column: Column<Todo> }) {
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button variant="ghost" size="sm" className="px-2" onClick={column.getToggleSortingHandler()}>
      {column.columnDef.meta?.label}
      <Icon className={sorted ? undefined : "text-muted-foreground"} />
    </Button>
  )
}
