import type { LucideIcon } from "lucide-react"
import type * as React from "react"

type Props = { icon: LucideIcon; title: string; text: string; action?: React.ReactNode }

export function EmptyState({ icon: Icon, title, text, action }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-md border border-dashed px-6 py-16 text-center">
      <Icon aria-hidden className="text-muted-foreground size-6" />
      <div className="flex flex-col gap-1">
        <h2 className="font-medium">{title}</h2>
        <p className="text-muted-foreground max-w-sm text-sm text-balance">{text}</p>
      </div>
      {action}
    </div>
  )
}
