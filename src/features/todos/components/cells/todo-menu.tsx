import type { Todo } from "@/shared/types/todo"
import { Button } from "@/shared/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/shared/ui/dropdown-menu"
import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

type Props = {
  todo: Todo
  onEdit: (todo: Todo) => void
  onDuplicate: (todo: Todo) => void
  onDelete: (todo: Todo) => void
}

export function TodoMenu({ todo, onEdit, onDuplicate, onDelete }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${todo.title}`}>
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(todo)}><Pencil /> Edit task</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onDuplicate(todo)}><Copy /> Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => onDelete(todo)}><Trash2 /> Delete task</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
