import type { Workspace } from '@/shared/types/workspace'
import { DropdownMenuItem } from '@/shared/ui/dropdown-menu'
import { Briefcase, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { paths } from '@/routes/paths'

const WorkspaceMenuItem = ({ workspace, isCurrent }: { workspace: Workspace, isCurrent: boolean }) => {
  const navigate = useNavigate()

  return (
    <DropdownMenuItem onClick={() => navigate(paths.workspace(workspace.id))}>
      <Briefcase /> <span className="truncate">{workspace.title}</span>
      {isCurrent && <Check className="ml-auto" />}
    </DropdownMenuItem>
  )
}

export default WorkspaceMenuItem
