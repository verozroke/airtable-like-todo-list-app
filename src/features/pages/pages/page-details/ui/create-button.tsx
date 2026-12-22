import { useAppDispatch } from '@/app/hooks'
import { openDialog } from '@/features/pages/slices/pages.slice'
import { setSelectedProject } from '@/features/projects/slices/projects.slice'
import { SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'
import { Plus } from 'lucide-react'

const PageCreateButton = ({ projectId }: { projectId: number }) => {
  const dispatch = useAppDispatch()
  const open = () => {
    dispatch(setSelectedProject(projectId))
    dispatch(openDialog())
  }
  return (
    <SidebarMenuItem>
      <SidebarMenuButton onClick={() => open()} className='text-muted-foreground'>
        <Plus />
        <span>Create page</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export default PageCreateButton
