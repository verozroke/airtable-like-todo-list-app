import { useAppDispatch } from '@/app/hooks'
import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'
import { Plus } from 'lucide-react'
import { openDialog } from '../slices/projects.slice'

const ProjectCreateButton = () => {
  const dispatch = useAppDispatch()
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => dispatch(openDialog())}>
              <Plus />
              <span>Create project</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export default ProjectCreateButton
