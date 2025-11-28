import { DropdownMenuItem } from '@/shared/ui/dropdown-menu'
import { Plus } from 'lucide-react'
import { openDialog } from '../slices/workspaces.slice'
import { useAppDispatch } from '@/app/hooks'

const WorkspaceCreateButton = () => {
  const dispatch = useAppDispatch()
  return (
    <DropdownMenuItem onClick={() => dispatch(openDialog())} className="w-60">
      <Plus /> Create Workspace
    </DropdownMenuItem>
  )
}

export default WorkspaceCreateButton