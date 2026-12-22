import type { TodoStatus } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/shared/ui/dropdown-menu"
import { ChevronDown, Trash2, X } from "lucide-react"
import { DeadlinePicker } from "./cells/deadline-picker"
import { StatusOptions } from "./cells/status-select"

type Props = {
  count: number
  onStatus: (status: TodoStatus) => void
  onDeadline: (deadline: string) => void
  onDelete: () => void
  onClear: () => void
}

/** What can be done with the ticked rows; sticks to the bottom so it stays at hand in a long list. */
export function BulkActions({ count, onStatus, onDeadline, onDelete, onClear }: Props) {
  return (
    <div role="toolbar" aria-label="Selected tasks" className="bg-background sticky bottom-3 z-20 mx-auto mt-3 flex w-fit max-w-full items-center gap-1 rounded-lg border p-1 shadow-md">
      <span className="px-2 text-sm whitespace-nowrap" aria-live="polite">{count} selected</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="px-2">Status <ChevronDown className="max-sm:hidden" /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <StatusOptions onChange={onStatus} />
        </DropdownMenuContent>
      </DropdownMenu>
      <DeadlinePicker label="Deadline" value="" onChange={onDeadline} className="px-2 max-sm:[&>svg]:hidden" />
      <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label="Delete selected" onClick={onDelete}>
        <Trash2 />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Clear selection" onClick={onClear}>
        <X />
      </Button>
    </div>
  )
}
