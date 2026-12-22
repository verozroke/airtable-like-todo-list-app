import { cn } from "@/lib/utils"
import { Button } from "@/shared/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/shared/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import * as React from "react"
import { EntityDialogs, type EntityAction } from "./entity-dialogs"

type Props = Omit<React.ComponentProps<typeof EntityDialogs>, "action" | "onClose"> & { className?: string }

/** "…" button with Rename and Delete. */
export function EntityMenu({ className, ...entity }: Props) {
  const [action, setAction] = React.useState<EntityAction>(null)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${entity.kind} ${entity.title}`}
            className={cn("text-muted-foreground", className)}
          >
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setAction("rename")}><Pencil /> Rename</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => setAction("delete")}><Trash2 /> Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <EntityDialogs action={action} onClose={() => setAction(null)} {...entity} />
    </>
  )
}
