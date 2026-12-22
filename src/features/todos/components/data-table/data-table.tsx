import { cn } from "@/lib/utils"
import type { Todo } from "@/shared/types/todo"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table"
import { flexRender, type Table as TableInstance } from "@tanstack/react-table"
import type * as React from "react"

type Props = {
  table: TableInstance<Todo>
  /** Shown instead of rows when nothing matches. */
  empty: React.ReactNode
  footer: React.ReactNode
}

export function DataTable({ table, empty, footer }: Props) {
  const rows = table.getRowModel().rows
  return (
    <div className="w-full overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="bg-background hover:bg-background">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn("bg-inherit", header.column.columnDef.meta?.className)}
                  aria-sort={
                    header.column.getIsSorted() === "asc" ? "ascending"
                      : header.column.getIsSorted() === "desc" ? "descending" : undefined
                  }
                >
                  {typeof header.column.columnDef.header === "string"
                    ? <span className="px-2">{header.column.columnDef.header}</span>
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              // Solid backgrounds, so that nothing shows through the pinned title column.
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="bg-background hover:bg-muted"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={cn("bg-inherit p-1", cell.column.columnDef.meta?.className)}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-32 text-center">
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="border-t p-1">{footer}</div>
    </div>
  )
}
