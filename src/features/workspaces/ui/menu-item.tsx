import { useAppDispatch } from '@/app/hooks'
import type { Workspace } from '@/shared/types/workspace'
import { DropdownMenuItem } from '@/shared/ui/dropdown-menu'
import { Briefcase } from 'lucide-react'
import { setSelectedWorkspace } from '../slices/workspaces.slice'
import { useNavigate } from 'react-router-dom'

const WorkspaceMenuItem = ({ workspace }: { workspace: Workspace }) => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const choose = async () => {
    dispatch(setSelectedWorkspace(workspace.id))
    navigate(`/workspace/${workspace.id}/`)
  }

  return (
    <DropdownMenuItem onClick={() => choose()} className="w-60">
      <Briefcase /> {workspace.title}
    </DropdownMenuItem>
  )
}

export default WorkspaceMenuItem