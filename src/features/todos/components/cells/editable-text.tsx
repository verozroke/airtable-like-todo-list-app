import { cn } from "@/lib/utils"
import { Input } from "@/shared/ui/input"
import * as React from "react"

type Props = {
  value: string
  onSave: (value: string) => void
  label: string
  placeholder?: string
  /** An empty value is dropped instead of saved. */
  required?: boolean
  className?: string
}

/** Text that turns into an input on click. Enter or leaving saves, Escape cancels. */
export function EditableText({ value, onSave, label, placeholder, required, className }: Props) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const cancelled = React.useRef(false)

  if (draft === null) {
    return (
      <button
        type="button"
        aria-label={`${label}: ${value || "empty"}. Edit`}
        title={value}
        onClick={() => {
          cancelled.current = false
          setDraft(value)
        }}
        className={cn(
          "hover:bg-accent focus-visible:ring-ring/50 h-8 w-full cursor-text truncate rounded-md px-2 text-left outline-none focus-visible:ring-[3px]",
          !value && "text-muted-foreground",
          className,
        )}
      >
        {value || placeholder}
      </button>
    )
  }

  const finish = () => {
    const next = draft.trim()
    setDraft(null)
    if (cancelled.current || next === value || (required && !next)) return
    onSave(next)
  }

  return (
    <Input
      autoFocus
      aria-label={label}
      value={draft}
      className="bg-background h-8 px-2"
      onChange={(e) => setDraft(e.target.value)}
      onBlur={finish}
      onKeyDown={(e) => {
        if (e.key === "Escape") cancelled.current = true
        if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur()
      }}
    />
  )
}
