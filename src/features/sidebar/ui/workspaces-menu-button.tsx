import { useAuth } from '@/features/auth/hooks/use-auth'
import { useWorkspaces } from '@/features/workspaces/hooks/use-workspaces.api'
import WorkspacesMenu from '@/features/workspaces/ui/menu'
import { useIds } from '@/routes/use-ids'
import { EntityDialogs, type EntityAction } from '@/shared/components/entity-dialogs'
import { DropdownMenu, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu'
import { SidebarMenuButton } from '@/shared/ui/sidebar'
import { BriefcaseBusiness, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const WorkspacesMenuButton = () => {
  const { user } = useAuth()
  const { workspaceId } = useIds()
  const { workspaces, updateWorkspace, deleteWorkspace } = useWorkspaces(user?.id)
  const workspace = workspaces?.find((w) => w.id === workspaceId)
  const [action, setAction] = useState<EntityAction>(null)
  const navigate = useNavigate()
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton className="font-medium">
            <BriefcaseBusiness />
            <span className="truncate">{workspace ? workspace.title : 'Select workspace'}</span>
            <ChevronDown className="ml-auto" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <WorkspacesMenu workspaces={workspaces ?? []} current={workspace} onAction={setAction} />
      </DropdownMenu>
      {workspace && (
        <EntityDialogs
          action={action}
          onClose={() => setAction(null)}
          kind="workspace"
          title={workspace.title}
          consequence="All its projects, pages and tasks go with it."
          onRename={(title) => updateWorkspace({ id: workspace.id, title }).unwrap()}
          onDelete={async () => {
            await deleteWorkspace(workspace.id).unwrap()
            navigate('/', { replace: true })
          }}
        />
      )}
    </>
  )
}

export default WorkspacesMenuButton
