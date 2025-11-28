import { DropdownMenuContent } from '@/shared/ui/dropdown-menu'
import WorkspaceMenuItem from './menu-item'
import type { Workspace } from '@/shared/types/workspace'
import WorkspaceCreateButton from './create-button'


const WorkspacesMenu = ({ workspaces }: { workspaces: Workspace[] }) => {
  return (
    <DropdownMenuContent>
      {workspaces.map((workspace) => (
        <WorkspaceMenuItem key={workspace.id} workspace={workspace} />
      ))}
      <WorkspaceCreateButton />
    </DropdownMenuContent>
  )
}

export default WorkspacesMenu