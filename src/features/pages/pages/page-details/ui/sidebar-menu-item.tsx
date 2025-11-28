import { useProjects } from '@/features/projects/hooks/use-projects'
import type { Page } from '@/shared/types/page'
import { SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'

const PageSidebarMenuItem = ({ page }: { page: Page }) => {
  const { project } = useProjects(undefined, page.project_id)
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <a href={`/workspace/${project?.workspace_id}/group/${page.project_id}/page/${page.id}`}>
          <span>{page.title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export default PageSidebarMenuItem