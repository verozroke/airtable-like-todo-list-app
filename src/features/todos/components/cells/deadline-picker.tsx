import { formatDay, toDate, toIsoDay } from "@/lib/dates"
import { cn } from "@/lib/utils"
import { Button } from "@/shared/ui/button"
import { Calendar } from "@/shared/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover"
import { CalendarIcon } from "lucide-react"
import * as React from "react"

type Props = {
  value: string
  onChange: (deadline: string) => void
  overdue?: boolean
  id?: string
  variant?: "ghost" | "outline"
  className?: string
  /** What the button says instead of the date. */
  label?: string
}

export function DeadlinePicker({ value, onChange, overdue, id, variant = "ghost", className, label }: Props) {
  const [open, setOpen] = React.useState(false)
  const choose = (deadline: string) => {
    setOpen(false)
    onChange(deadline)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant={variant}
          size="sm"
          aria-label={label ?? `Deadline: ${formatDay(value) || "none"}${overdue ? ", overdue" : ""}`}
          className={cn(
            "justify-start font-normal",
            !label && !value && "text-muted-foreground",
            overdue && "text-destructive hover:text-destructive",
            className,
          )}
        >
          <CalendarIcon className={overdue ? undefined : "text-muted-foreground"} />
          {label ?? (formatDay(value) || "Set date")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={toDate(value)}
          defaultMonth={toDate(value)}
          onSelect={(date) => choose(toIsoDay(date))}
          className="max-md:[--cell-size:--spacing(11)]"
        />
        {(value || label) && (
          <div className="border-t p-2">
            <Button type="button" variant="ghost" size="sm" className="w-full" onClick={() => choose("")}>
              Remove date
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
