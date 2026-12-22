import type { TodoStatus } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/shared/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"
import { STATUSES, statusOf } from "../../statuses"

export function StatusDot({ status }: { status: TodoStatus }) {
  return <span aria-hidden className={cn("size-2 shrink-0 rounded-full", statusOf(status).dot)} />
}

type Props = {
  value: TodoStatus
  onChange: (status: TodoStatus) => void
  id?: string
  variant?: "ghost" | "outline"
  className?: string
}

export function StatusSelect({ value, onChange, id, variant = "ghost", className }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          id={id}
          type="button"
          variant={variant}
          size="sm"
          aria-label={`Status: ${statusOf(value).label}`}
          className={cn("justify-start font-normal", className)}
        >
          <StatusDot status={value} />
          {statusOf(value).label}
          <ChevronDown className="ml-auto text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <StatusOptions value={value} onChange={onChange} />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function StatusOptions({ value, onChange }: { value?: TodoStatus; onChange: (status: TodoStatus) => void }) {
  return (
    <DropdownMenuRadioGroup value={value ?? ""} onValueChange={(next) => onChange(next as TodoStatus)}>
      {STATUSES.map((status) => (
        <DropdownMenuRadioItem key={status.value} value={status.value}>
          <StatusDot status={status.value} />
          {status.label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  )
}
