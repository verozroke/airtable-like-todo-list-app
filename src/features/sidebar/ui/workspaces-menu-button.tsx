import { useAppSelector } from '@/app/hooks'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { useWorkspaces } from '@/features/workspaces/hooks/use-workspaces.api'
import WorkspacesMenu from '@/features/workspaces/ui/menu'
import { DropdownMenu, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu'
import { SidebarMenuButton } from '@/shared/ui/sidebar'
import { BriefcaseBusiness, ChevronDown } from 'lucide-react'

const WorkspacesMenuButton = () => {
  const { user } = useAuth()
  const { selectedWorkspace } = useAppSelector(state => state.workspaces)
  const { workspaces, workspace } = useWorkspaces(user?.id, selectedWorkspace)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton>
          <BriefcaseBusiness />
          {workspace ? workspace.title : 'Select workspace'}
          <ChevronDown className="ml-auto" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <WorkspacesMenu workspaces={workspaces ? workspaces : []} />
    </DropdownMenu>
  )
}

export default WorkspacesMenuButton