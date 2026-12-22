import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/shared/ui/dropdown-menu'
import WorkspaceMenuItem from './menu-item'
import type { Workspace } from '@/shared/types/workspace'
import WorkspaceCreateButton from './create-button'
import { Pencil, Trash2 } from 'lucide-react'

type Props = {
  workspaces: Workspace[]
  current?: Workspace
  onAction: (action: 'rename' | 'delete') => void
}

const WorkspacesMenu = ({ workspaces, current, onAction }: Props) => {
  return (
    <DropdownMenuContent align="start" className="w-60">
      {workspaces.map((workspace) => (
        <WorkspaceMenuItem key={workspace.id} workspace={workspace} isCurrent={workspace.id === current?.id} />
      ))}
      <WorkspaceCreateButton />
      {current && (
        <>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onAction('rename')}><Pencil /> Rename workspace</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => onAction('delete')}><Trash2 /> Delete workspace</DropdownMenuItem>
        </>
      )}
    </DropdownMenuContent>
  )
}

export default WorkspacesMenu
